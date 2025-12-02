import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, StopCircle, RefreshCw, Video, AlertTriangle, MapPin } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { Sidebar } from "./Sidebar";

export default function LiveFeed() {
  const { isDark } = useTheme();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isCameraOn, setIsCameraOn] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Mumbai - Signal 21");

  const LOCATIONS = [
    "Mumbai - Signal 21",
    "Delhi - Sector 10",
    "Bangalore - MG Road",
    "Hyderabad - Hitech City",
    "Pune - Hinjewadi Phase 1",
  ];

  // UI Styling Sync with Landing Page Theme
  const textPrimary = isDark ? "text-white" : "text-slate-900";
  const textSecondary = isDark ? "text-slate-400" : "text-slate-600";
  const bgGradient = isDark 
    ? "bg-gradient-to-br from-[#0b0b0b] via-[#111827] to-black" 
    : "bg-gradient-to-br from-slate-50 via-white to-slate-100";

  const cardBg = isDark
    ? "bg-slate-900/40 border border-slate-800 backdrop-blur-2xl"
    : "bg-white/60 border border-slate-200 backdrop-blur-2xl";

  const primaryButton = 
    "px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-medium flex items-center gap-2";

  const secondaryButton = 
    "px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2";

  const dangerButton = 
    "px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-medium flex items-center gap-2";

  // Camera control logic
  const startCamera = async () => {
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = streamRef.current;
        setIsCameraOn(true);
      }
    } catch (error) {
      console.error("Camera access failed:", error);
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    setIsCameraOn(false);
  };

  const refreshFeed = () => {
    if (isCameraOn) {
      stopCamera();
      setTimeout(startCamera, 500);
    }
  };

  return (
    <div className={`flex min-h-screen ${bgGradient}`}>
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Page Content */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1 p-12"
      >
        {/* Page Heading */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className={`text-4xl font-bold ${textPrimary}`}>Live Feed</h1>
            <p className={`${textSecondary}`}>
              Monitor live traffic cameras in real time from various locations.
            </p>
          </div>

          {/* Location Selector */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className={`p-3 rounded-xl border bg-transparent backdrop-blur-lg text-sm cursor-pointer ${
                isDark ? "border-slate-700 text-white" : "border-slate-300 text-slate-900"
              }`}
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc} className="text-black">
                  {loc}
                </option>
              ))}
            </select>
          </motion.div>
        </div>

        {/* Camera Card */}
        <motion.div
          className={`rounded-3xl p-6 flex flex-col gap-6 shadow-xl ${cardBg}`}
          initial={{ scale: 0.97 }}
          animate={{ scale: 1 }}
        >
          <h3 className={`flex items-center gap-2 font-semibold text-lg ${textPrimary}`}>
            <MapPin className="w-5 h-5 text-violet-400" /> {selectedLocation}
          </h3>

          <div className="w-full h-[400px] rounded-xl overflow-hidden bg-black flex items-center justify-center shadow-lg">
            {isCameraOn ? (
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Video className="w-16 h-16 text-violet-400" />
                <p className="text-slate-400">Camera is currently inactive.</p>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex gap-4 items-center justify-center">
            {!isCameraOn && (
              <motion.button whileHover={{ scale: 1.05 }} onClick={startCamera} className={primaryButton}>
                <Camera className="w-5 h-5" /> Start Live Feed
              </motion.button>
            )}

            {isCameraOn && (
              <>
                <motion.button whileHover={{ scale: 1.05 }} onClick={stopCamera} className={dangerButton}>
                  <StopCircle className="w-5 h-5" /> Stop Live Feed
                </motion.button>

                <motion.button whileHover={{ scale: 1.05 }} onClick={refreshFeed} className={secondaryButton}>
                  <RefreshCw className="w-5 h-5" /> Refresh
                </motion.button>
              </>
            )}
          </div>

          {!isCameraOn && (
            <p className="flex items-center justify-center gap-2 text-xs text-red-400 mt-3">
              <AlertTriangle className="w-4 h-4" /> Camera permissions required.
            </p>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
