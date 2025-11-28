import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrafficCone, LogOut, RefreshCw, Activity } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { LaneCard } from '../components/LaneCard';

interface LaneState {
  lane: string;
  imagePreview: string | null;
  isCameraActive: boolean;
}

interface TrafficPrediction {
  lane: string;
  duration: number;
}

const LANES = ['A', 'B', 'C', 'D'];

export const Dashboard = () => {
  const { isDark } = useTheme();

  const bgClass = isDark
    ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-black'
    : 'bg-gradient-to-br from-slate-50 via-white to-slate-100';

  const textPrimaryClass = isDark ? 'text-white' : 'text-slate-900';
  const textSecondaryClass = isDark ? 'text-slate-400' : 'text-slate-600';
  const cardBgClass = isDark
    ? 'bg-gradient-to-br from-slate-900/70 to-slate-800/50 backdrop-blur-xl border border-slate-700/40 shadow-lg'
    : 'bg-gradient-to-br from-white/80 to-slate-100/60 backdrop-blur-xl border border-slate-200/40 shadow-md';
  const navBgClass = isDark
    ? 'border-slate-800/30 bg-black/40 backdrop-blur-2xl shadow-lg'
    : 'border-slate-200/30 bg-white/40 backdrop-blur-2xl shadow-md';

  const [laneStates, setLaneStates] = useState<Record<string, LaneState>>(
    LANES.reduce(
      (acc, lane) => ({
        ...acc,
        [lane]: { lane, imagePreview: null, isCameraActive: false },
      }),
      {}
    )
  );
  const [prediction, setPrediction] = useState<TrafficPrediction | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && prediction) {
      setPrediction(null);
      if (autoRefresh) {
        setTimeout(() => handleAnalyze(), 1000);
      }
    }
  }, [countdown, prediction, autoRefresh]);

  const mockAPICall = async (): Promise<TrafficPrediction> => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const randomLane = LANES[Math.floor(Math.random() * LANES.length)];
    const randomDuration = Math.floor(Math.random() * 20) + 10;
    return { lane: randomLane, duration: randomDuration };
  };

  const handleImageSelect = (lane: string, file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setLaneStates((prev) => ({
        ...prev,
        [lane]: {
          ...prev[lane],
          imagePreview: reader.result as string,
          isCameraActive: false,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleStartCamera = (lane: string) => {
    setLaneStates((prev) => ({
      ...prev,
      [lane]: { ...prev[lane], isCameraActive: true },
    }));
  };

  const handleStopCamera = (lane: string) => {
    setLaneStates((prev) => ({
      ...prev,
      [lane]: { ...prev[lane], isCameraActive: false },
    }));
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const result = await mockAPICall();
      setPrediction(result);
      setCountdown(result.duration);
    } catch (error) {
      console.error('Error analyzing traffic:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSignOut = async () => {
    try {
      // add sign out logic here
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      {/* Navbar */}
      <nav
        className={`px-6 py-4 flex justify-between items-center border-b ${navBgClass}`}
      >
        <div className="flex items-center gap-3">
          <TrafficCone className="w-8 h-8 text-emerald-400 drop-shadow-lg" />
          <span
            className={`text-2xl font-bold tracking-tight ${textPrimaryClass}`}
          >
            SmartTraffic<span className="text-emerald-400">AI</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={handleSignOut}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 hover:scale-105 ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-white'
                : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
            }`}
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1
            className={`text-4xl font-extrabold tracking-tight ${textPrimaryClass} mb-2`}
          >
            Traffic Control Dashboard
          </h1>
          <p className={`text-base ${textSecondaryClass}`}>
            Monitor and optimize live traffic flow with AI insights
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`backdrop-blur-xl ${cardBgClass} border rounded-2xl p-6 mb-8`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 hover:scale-[1.02] active:scale-[0.98]
                           disabled:bg-slate-600 disabled:cursor-not-allowed text-white rounded-xl font-semibold
                           transition-all duration-200 shadow-md flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Activity className="w-5 h-5" />
                    Analyze Traffic
                  </>
                )}
              </button>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className={`w-4 h-4 text-emerald-500 rounded focus:ring-emerald-500 focus:ring-2 transition-colors duration-300 ${
                    isDark
                      ? 'bg-slate-700 border-slate-600'
                      : 'bg-white border-slate-300'
                  }`}
                />
                <span className={`font-medium ${textPrimaryClass}`}>
                  Auto-refresh
                </span>
              </label>
            </div>

            {/* Active signal */}
            {prediction && countdown > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex items-center justify-between gap-6 px-8 py-4 rounded-2xl shadow-lg ${
                  isDark
                    ? 'bg-emerald-600/20 border border-emerald-500/30'
                    : 'bg-emerald-100/70 border border-emerald-300'
                }`}
              >
                <div>
                  <div className="text-sm font-medium text-emerald-500">
                    Active Lane
                  </div>
                  <div className="text-3xl font-bold text-emerald-400">
                    Lane {prediction.lane}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-emerald-500">
                    Time Left
                  </div>
                  <div className="text-3xl font-bold text-emerald-400">
                    {countdown}s
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Lane Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LANES.map((lane) => (
            <motion.div
              key={lane}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <LaneCard
                lane={lane}
                isGreen={prediction?.lane === lane && countdown > 0}
                countdown={prediction?.lane === lane ? countdown : 0}
                onImageSelect={handleImageSelect}
                onStartCamera={handleStartCamera}
                onStopCamera={handleStopCamera}
                isCameraActive={laneStates[lane].isCameraActive}
                imagePreview={laneStates[lane].imagePreview}
              />
            </motion.div>
          ))}
        </div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`mt-8 ${cardBgClass} border rounded-2xl p-6`}
        >
          <h2 className={`text-xl font-bold ${textPrimaryClass} mb-4`}>
            System Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: 'Active Lanes',
                value: `${Object.values(laneStates).filter(
                  (s) => s.imagePreview || s.isCameraActive
                ).length} / 4`,
                icon: <Activity />,
              },
              {
                label: 'Current Signal',
                value: prediction ? `Lane ${prediction.lane}` : 'None',
                icon: <TrafficCone />,
              },
              {
                label: 'Auto-refresh',
                value: autoRefresh ? 'Enabled' : 'Disabled',
                icon: <RefreshCw />,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className={`rounded-xl p-5 flex items-center gap-4 ${
                  isDark ? 'bg-slate-900/60' : 'bg-white/70'
                } backdrop-blur-xl border border-slate-300/20`}
              >
                <div className="text-emerald-500">{item.icon}</div>
                <div>
                  <div className={`${textSecondaryClass} text-sm`}>
                    {item.label}
                  </div>
                  <div className={`text-2xl font-bold ${textPrimaryClass}`}>
                    {item.value}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
