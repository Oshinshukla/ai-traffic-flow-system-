import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
        isDark ? 'bg-slate-800' : 'bg-slate-200'
      } border ${isDark ? 'border-slate-700' : 'border-slate-300'}`}
    >
      <motion.div
        initial={false}
        animate={{
          x: isDark ? 28 : 4,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-300 ${
          isDark ? 'bg-slate-700' : 'bg-white'
        }`}
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-amber-300" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500" />
        )}
      </motion.div>
    </motion.button>
  );
};
