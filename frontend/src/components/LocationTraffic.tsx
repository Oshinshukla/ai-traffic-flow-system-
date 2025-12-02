import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Globe, Search, AlertTriangle, Navigation, TrafficCone } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { useTheme } from "../contexts/ThemeContext";

const LOCATIONS = [
  "Mumbai - Andheri East",
  "Delhi - Ring Road",
  "Bangalore - Electronic City",
  "Hyderabad - Jubilee Hills",
  "Pune - Baner Road",
];

export default function LocationTraffic() {
  const { isDark } = useTheme();
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);

  const bg = isDark
    ? "bg-gradient-to-br from-[#0b0b0b] via-[#111827] to-black"
    : "bg-gradient-to-br from-slate-50 via-white to-slate-100";

  const textPrimary = isDark ? "text-white" : "text-slate-900";
  const textSecondary = isDark ? "text-slate-400" : "text-slate-600";

  const cardBg = isDark
    ? "bg-slate-900/40 border border-slate-800 backdrop-blur-xl"
    : "bg-white/60 border border-slate-200 backdrop-blur-xl";

  const mockTrafficSpots = [
    { name: "Intersection 1", level: "Heavy", color: "bg-red-500" },
    { name: "Intersection 2", level: "Moderate", color: "bg-yellow-400" },
    { name: "Intersection 3", level: "Smooth", color: "bg-green-500" },
    { name: "Intersection 4", level: "Heavy", color: "bg-red-500" },
  ];

  return (
    <div className={`flex min-h-screen ${bg}`}>
      <Sidebar />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 p-12"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className={`text-4xl font-bold ${textPrimary}`}>Location Traffic</h1>
            <p className={textSecondary}>Live area traffic and congestion map preview.</p>
          </div>

          {/* Search/Selector */}
          <motion.div whileHover={{ scale: 1.02 }} className="flex gap-3">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className={`p-3 rounded-xl border bg-transparent backdrop-blur-lg cursor-pointer ${
                isDark ? "border-slate-700 text-white" : "border-slate-400 text-slate-900"
              }`}
            >
              {LOCATIONS.map((loc) => (
                <option className="text-black" key={loc} value={loc}>{loc}</option>
              ))}
            </select>

            <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-90 text-white flex items-center gap-2">
              <Search className="w-4 h-4" /> Search
            </button>
          </motion.div>
        </div>

        {/* Map Display */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className={`rounded-3xl p-6 shadow-xl flex flex-col gap-4 items-center justify-center h-[380px] mb-10 ${cardBg}`}
        >
          <Globe className="w-20 h-20 text-indigo-400" />
          <p className={`text-lg ${textSecondary}`}>Interactive Heatmap Coming Soon</p>

          <button className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition text-white flex items-center gap-2">
            <Navigation className="w-4 h-4" /> Enable Live GPS Mode
          </button>
        </motion.div>

        {/* Traffic Status Summary */}
        <h2 className={`text-2xl font-semibold mb-4 ${textPrimary}`}>Traffic Highlights</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockTrafficSpots.map((spot, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.04 }}
              className={`rounded-xl p-6 shadow-lg border ${cardBg}`}
            >
              <div className="flex justify-between mb-3">
                <h3 className={`font-semibold text-lg ${textPrimary}`}>{spot.name}</h3>
                <TrafficCone className="text-indigo-400" />
              </div>

              <div className="h-28 rounded-xl bg-black/40 flex items-center justify-center">
                <span className="text-slate-400">📍 preview image</span>
              </div>

              <div className="mt-4">
                <span className={`px-3 py-1 rounded-full text-white text-xs ${spot.color}`}>
                  {spot.level}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Alert Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.02 }}
          className={`mt-10 rounded-2xl p-6 flex items-center gap-4 ${cardBg}`}
        >
          <AlertTriangle className="text-yellow-500 w-6 h-6" />
          <p className={`${textSecondary}`}>
            Live satellite and camera overlays will be enabled once location permissions are granted.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
