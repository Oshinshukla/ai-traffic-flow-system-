import os
import io
import logging
import base64
from typing import Dict, Optional

from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import numpy as np
import cv2

from ultralytics import YOLO

logging.basicConfig(
    level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger("traffic-server")

app = Flask(__name__)
CORS(app)

YOLO_MODEL_PATH = "yolov8n.pt"

VEHICLE_CLASSES = {2, 3, 5, 7}


try:
    logger.info("Loading YOLO model...")
    model = YOLO(YOLO_MODEL_PATH)  
    logger.info("YOLO model loaded.")
except Exception as e:
    logger.exception("Failed to load YOLO model. Make sure ultralytics is installed and you have network for downloading model.")
    raise


def pil_to_bgr_np(img: Image.Image) -> np.ndarray:
    """Convert PIL Image to OpenCV BGR numpy array."""
    rgb = img.convert("RGB")
    arr = np.array(rgb)
    bgr = cv2.cvtColor(arr, cv2.COLOR_RGB2BGR)
    return bgr

def decode_base64_image(data: str) -> Optional[np.ndarray]:
    """Decode a base64 image (data URI or raw base64) -> BGR numpy array"""
    try:
        if ',' in data:
            _, b64 = data.split(',', 1)
        else:
            b64 = data
        image_bytes = base64.b64decode(b64)
        img = Image.open(io.BytesIO(image_bytes))
        return pil_to_bgr_np(img)
    except Exception as e:
        logger.exception("Failed to decode base64 image")
        return None

def decode_file_storage(file_storage) -> Optional[np.ndarray]:
    """Decode Flask FileStorage -> BGR numpy array"""
    try:
        file_stream = file_storage.stream if hasattr(file_storage, "stream") else io.BytesIO(file_storage.read())
        img = Image.open(file_stream)
        return pil_to_bgr_np(img)
    except Exception as e:
        logger.exception("Failed to decode uploaded file")
        return None

def detect_vehicles_in_image(image_bgr: np.ndarray) -> int:
    """
    Run YOLO inference on a BGR numpy array and count vehicle detections.
    Returns number of detected vehicles (confidence threshold applied).
    """
    try:
        rgb = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2RGB)
        results = model(rgb, verbose=False) 

        vehicle_count = 0
        for res in results:
            boxes = getattr(res, "boxes", None)
            if boxes is None:
                continue

            try:
                cls_list = boxes.cls.cpu().numpy().tolist()
                conf_list = boxes.conf.cpu().numpy().tolist()
            except Exception:
                try:
                    cls_list = [int(x) for x in boxes.cls]
                    conf_list = [float(x) for x in boxes.conf]
                except Exception:
                    cls_list = []
                    conf_list = []
                    for b in boxes:
                        try:
                            cls_list.append(int(getattr(b, "cls", [0])[0]))
                        except Exception:
                            cls_list.append(0)
                        try:
                            conf_list.append(float(getattr(b, "conf", [0.0])[0]))
                        except Exception:
                            conf_list.append(0.0)

            for cls_id, conf in zip(cls_list, conf_list):
                try:
                    cls_id_int = int(cls_id)
                    conf_f = float(conf)
                except Exception:
                    continue
                if cls_id_int in VEHICLE_CLASSES and conf_f >= 0.4:
                    vehicle_count += 1

        return vehicle_count
    except Exception as e:
        logger.exception("Error during YOLO inference")
        return 0

def calculate_signal_timing(vehicle_counts: Dict[str,int]):
    MIN_GREEN_TIME = 15
    MAX_GREEN_TIME = 90
    TIME_PER_VEHICLE = 3

    max_lane = max(vehicle_counts, key=vehicle_counts.get)
    signal_states = {}

    for lane, count in vehicle_counts.items():
        if lane == max_lane:
            green_duration = min(MAX_GREEN_TIME, max(MIN_GREEN_TIME, count * TIME_PER_VEHICLE))
            signal_states[lane] = {"signal": "green", "duration": green_duration, "vehicle_count": count}
        else:
            if count == 0:
                red_duration = MIN_GREEN_TIME
            else:
                red_duration = min(MAX_GREEN_TIME, max(MIN_GREEN_TIME, count * TIME_PER_VEHICLE))
            signal_states[lane] = {"signal": "red", "duration": red_duration, "vehicle_count": count}

    return signal_states

def calculate_advanced_timing(vehicle_counts: Dict[str,int]):
    total_vehicles = sum(vehicle_counts.values())
    if total_vehicles == 0:
        return {lane: {"signal": "red" if i > 0 else "green", "duration": 15, "vehicle_count": 0}
                for i, lane in enumerate(vehicle_counts.keys())}

    signal_states = {}
    total_time = 120
    sorted_lanes = sorted(vehicle_counts.items(), key=lambda x: x[1], reverse=True)

    for idx, (lane, count) in enumerate(sorted_lanes):
        proportion = count / total_vehicles if total_vehicles > 0 else 0
        if idx == 0:
            green_time = max(20, min(70, int(proportion * total_time)))
            signal_states[lane] = {
                "signal": "green",
                "duration": green_time,
                "vehicle_count": count,
                "priority": "high" if count > 15 else "normal"
            }
        else:
            wait_time = max(15, min(60, int(proportion * total_time)))
            signal_states[lane] = {
                "signal": "red",
                "duration": wait_time,
                "vehicle_count": count,
                "priority": "high" if count > 15 else "normal"
            }

    # reorder to original lane order
    ordered = {lane: signal_states[lane] for lane in vehicle_counts.keys()}
    return ordered


@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "model": "YOLOv8", "version": "1.0"}), 200

@app.route("/test", methods=["GET"])
def test_endpoint():
    dummy_counts = {"lane1": 12, "lane2": 7, "lane3": 20, "lane4": 5}
    signal_states = calculate_signal_timing(dummy_counts)
    return jsonify({
        "signals": signal_states,
        "summary": {
            "total_vehicles": sum(dummy_counts.values()),
            "busiest_lane": "lane3",
            "analysis_mode": "test"
        }
    }), 200

@app.route("/analyze", methods=["POST"])
def analyze_traffic():
    """
    Expects exactly these 4 lanes:
      - lane1
      - lane2
      - lane3
      - lane4

    Two accepted payload styles:
      1) multipart/form-data with files: lanes provided as files under keys 'lane1'..'lane4'
      2) application/json with base64-encoded images mapped by lane names:
         { "lane1": "<base64 data>", "lane2": "...", ... }
    """
    try:
        lane_keys = ["lane1", "lane2", "lane3", "lane4"]
        vehicle_counts: Dict[str,int] = {}

        # If JSON, expect base64 image strings for each lane
        if request.is_json:
            data = request.get_json()
            # Validate presence of all four lanes
            missing = [k for k in lane_keys if k not in data or not data.get(k)]
            if missing:
                return jsonify({"error": f"Missing lanes in JSON payload: {missing}. Provide lane1..lane4 base64 images."}), 400

            for lane in lane_keys:
                decoded = decode_base64_image(data[lane])
                if decoded is None:
                    return jsonify({"error": f"Failed to decode base64 image for {lane}"}), 400
                count = detect_vehicles_in_image(decoded)
                vehicle_counts[lane] = count

        else:
            # multipart/form-data: expect file uploads
            files = request.files
            missing = [k for k in lane_keys if k not in files]
            if missing:
                return jsonify({"error": f"Missing files in form-data: {missing}. Provide lane1..lane4 as files."}), 400

            for lane in lane_keys:
                file = files.get(lane)
                if file is None:
                    return jsonify({"error": f"{lane} not provided"}), 400
                decoded = decode_file_storage(file)
                if decoded is None:
                    return jsonify({"error": f"Failed to decode uploaded file for {lane}"}), 400
                count = detect_vehicles_in_image(decoded)
                vehicle_counts[lane] = count

        # Choose timing algorithm
        use_advanced = request.args.get("advanced", "false").lower() == "true"
        if use_advanced:
            signals = calculate_advanced_timing(vehicle_counts)
            mode = "advanced"
        else:
            signals = calculate_signal_timing(vehicle_counts)
            mode = "standard"

        response = {
            "signals": signals,
            "summary": {
                "total_vehicles": sum(vehicle_counts.values()),
                "busiest_lane": max(vehicle_counts, key=vehicle_counts.get),
                "analysis_mode": mode,
                "vehicle_counts": vehicle_counts
            }
        }
        return jsonify(response), 200

    except Exception as e:
        logger.exception("Unhandled exception in /analyze")
        return jsonify({"error": "Internal server error", "details": str(e)}), 500

if __name__ == "__main__":
    logger.info("Starting Traffic Light Control System API")
    logger.info("Endpoints: POST /analyze  GET /health  GET /test")
    app.run(debug=True, host="0.0.0.0", port=5000) 