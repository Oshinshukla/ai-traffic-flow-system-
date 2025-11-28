import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Upload, Play, StopCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface LaneCardProps {
  lane: string;
  isGreen: boolean;
  countdown: number;
  onImageSelect: (lane: string, file: File) => void;
  onStartCamera: (lane: string) => void;
  onStopCamera: (lane: string) => void;
  isCameraActive: boolean;
  imagePreview: string | null;
}

export const LaneCard = ({
  lane,
  isGreen,
  countdown,
  onImageSelect,
  onStartCamera,
  onStopCamera,
  isCameraActive,
  imagePreview,
}: LaneCardProps) => {
  const { isDark } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const cardBgClass = isDark
    ? 'bg-slate-950/50 border-slate-800/50'
    : 'bg-white/50 border-slate-200/50';
  const textPrimaryClass = isDark ? 'text-white' : 'text-slate-900';
  const textSecondaryClass = isDark ? 'text-slate-500' : 'text-slate-400';
  const videoBgClass = isDark ? 'bg-slate-900/50' : 'bg-slate-100/50';
  const buttonBgClass = isDark
    ? 'bg-slate-700 hover:bg-slate-600'
    : 'bg-slate-300 hover:bg-slate-400';

  useEffect(() => {
    if (isCameraActive && videoRef.current) {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((mediaStream) => {
          setStream(mediaStream);
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
          }
        })
        .catch((err) => {
          console.error('Error accessing camera:', err);
          onStopCamera(lane);
        });
    } else if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [isCameraActive]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageSelect(lane, file);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`backdrop-blur-lg border rounded-xl p-6 transition-all duration-300 ${
        isGreen ? 'border-emerald-500 shadow-lg shadow-emerald-500/20' : cardBgClass
      } ${!isGreen && cardBgClass}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-xl font-bold ${textPrimaryClass}`}>Lane {lane}</h3>
        <div className="flex items-center gap-3">
          <motion.div
            animate={{
              boxShadow: isGreen
                ? '0 0 20px rgba(16, 185, 129, 0.8)'
                : '0 0 20px rgba(239, 68, 68, 0.8)',
            }}
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isGreen ? 'bg-emerald-500' : 'bg-red-500'
            }`}
          >
            {isGreen && countdown > 0 && (
              <span className="text-white font-bold text-lg">{countdown}</span>
            )}
          </motion.div>
        </div>
      </div>

      <div className={`aspect-video ${videoBgClass} rounded-lg mb-4 overflow-hidden relative transition-colors duration-300`}>
        {isCameraActive ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : imagePreview ? (
          <img src={imagePreview} alt={`Lane ${lane}`} className="w-full h-full object-cover" />
        ) : (
          <div className={`w-full h-full flex items-center justify-center ${textSecondaryClass}`}>
            <Camera className="w-16 h-16" />
          </div>
        )}
        {isGreen && countdown > 0 && (
          <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-lg shadow-lg">
            {countdown}s
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => fileInputRef.current?.click()}
          className={`flex-1 py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium ${
            isDark
              ? 'bg-slate-700 hover:bg-slate-600 text-white'
              : 'bg-slate-300 hover:bg-slate-400 text-slate-900'
          }`}
        >
          <Upload className="w-4 h-4" />
          Upload
        </button>
        <button
          onClick={() => (isCameraActive ? onStopCamera(lane) : onStartCamera(lane))}
          className={`flex-1 py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium ${
            isCameraActive
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white'
          }`}
        >
          {isCameraActive ? (
            <>
              <StopCircle className="w-4 h-4" />
              Stop
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Live
            </>
          )}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </motion.div>
  );
};
