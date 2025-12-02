import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { useTheme } from "../contexts/ThemeContext";
import { Camera, Upload, Activity, RefreshCw, Clock } from "lucide-react";

const LANES = ["A", "B", "C", "D"];
const API_URL = "http://127.0.0.1:5000/analyze";

export default function TrafficAnalysis() {
  const { isDark } = useTheme();

  const [laneImages, setLaneImages] = useState<Record<string, string | null>>(
    Object.fromEntries(LANES.map((lane) => [lane, null]))
  );

  const [prediction, setPrediction] = useState<{
    lane: string;
    duration: number;
    signals: any;
  } | null>(null);

  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    if (!prediction || timer <= 0) return;

    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);

    if (timer === 1 && auto) {
      setTimeout(() => analyzeTraffic(), 800);
    }

    return () => clearInterval(interval);
  }, [timer, auto, prediction]);

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });

  const analyzeTraffic = async () => {
    setLoading(true);

    try {
      const payload: Record<string, string> = {};
      LANES.forEach((lane, index) => {
        payload[`lane${index + 1}`] = laneImages[lane] || "";
      });

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      const greenLaneKey = Object.keys(data.signals).find(
        (l) => data.signals[l].signal === "green"
      );

      const laneLetter = LANES[parseInt(greenLaneKey.replace("lane", "")) - 1];
      const duration = data.signals[greenLaneKey].duration;

      setPrediction({
        lane: laneLetter,
        duration,
        signals: data.signals,
      });

      setTimer(duration);

    } catch (error) {
      console.error("❌ Error calling Flask API:", error);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- UI Styling ----------------
  const bg = isDark
    ? "bg-gradient-to-br from-[#0b0b0b] via-[#111827] to-black"
    : "bg-gradient-to-br from-slate-50 via-white to-slate-100";

  const cardBg = isDark
    ? "bg-slate-900/40 border border-slate-800 backdrop-blur-xl"
    : "bg-white/60 border border-slate-200 backdrop-blur-xl";

  const textPrimary = isDark ? "text-white" : "text-slate-900";
  const textSecondary = isDark ? "text-slate-400" : "text-slate-600";

  const getSignalColor = (lane: string) => {
    if (!prediction) return "bg-gray-500/30";

    return prediction.lane === lane ? "bg-green-500" : "bg-red-600/70";
  };

  return (
    <div className={`flex min-h-screen ${bg}`}>
      <Sidebar />

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 p-12">
        
        {/* Header */}
        <div className="flex justify-between mb-10">
          <div>
            <h1 className={`text-4xl font-bold ${textPrimary}`}>Traffic Analysis</h1>
            <p className={textSecondary}>Real-time traffic AI with countdown logic</p>
          </div>

          <motion.button
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            onClick={analyzeTraffic}
            className={`px-6 py-3 rounded-xl text-white flex items-center gap-2 transition-all
            ${loading ? "bg-gray-500 cursor-not-allowed" : "bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-90"}`}
          >
            {loading ? <><RefreshCw className="animate-spin w-5 h-5" /> Processing...</> : <><Activity />Analyze</>}
          </motion.button>
        </div>

        {/* Lanes */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {LANES.map((lane) => (
            <motion.div key={lane} whileHover={{ scale: 1.02 }} className={`rounded-3xl p-5 shadow-lg ${cardBg}`}>
              
              <div className="flex justify-between items-center mb-3">
                <h2 className={`text-xl font-bold ${textPrimary}`}>Lane {lane}</h2>
                <div className={`w-4 h-4 rounded-full ${getSignalColor(lane)}`} />
              </div>

              <div className="w-full h-40 rounded-xl bg-black/40 flex items-center justify-center overflow-hidden">
                {laneImages[lane] ? (
                  <img src={laneImages[lane]!} className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="flex flex-col items-center text-slate-500">
                    <Camera className="w-6 h-6" /> No image
                  </div>
                )}
              </div>

              <label className="mt-4 block cursor-pointer">
                <div className="px-4 py-2 rounded-xl bg-violet-500/20 text-violet-300 flex justify-center gap-2">
                  <Upload className="w-4 h-4" /> Upload Image
                </div>
                <input
                  type="file"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const b64 = await fileToBase64(file);
                      setLaneImages((prev) => ({ ...prev, [lane]: b64 }));
                    }
                  }}
                />
              </label>
            </motion.div>
          ))}
        </div>

        {/* Output Card */}
        {prediction && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`rounded-3xl p-6 shadow-xl ${cardBg}`}>
            <div className="flex items-center gap-4">
              <Clock className="text-green-400 w-6 h-6" />
              <h2 className={`text-2xl font-bold ${textPrimary}`}>
                Lane {prediction.lane} GREEN for {timer}s
              </h2>
            </div>

            {/* Auto Toggle */}
            <label className="flex items-center gap-2 cursor-pointer mt-4">
              <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} className="scale-150" />
              <span className={textSecondary}>Auto Cycle</span>
            </label>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
