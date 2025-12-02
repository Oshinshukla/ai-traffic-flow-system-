import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Video, BarChart3, MapPin, Zap } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const sidebarLinks = [
  { icon: <Video className="w-5 h-5" />, label: 'Live Feed', path: '/live-feed' },
  { icon: <BarChart3 className="w-5 h-5" />, label: 'Traffic Analysis', path: '/traffic-analysis' },
  { icon: <MapPin className="w-5 h-5" />, label: 'Location Traffic', path: '/location-traffic' },
];

export const Sidebar = () => {
  const { isDark } = useTheme();

  const activeClass = isDark
    ? 'bg-emerald-600/10 text-emerald-400 border-l-4 border-emerald-500'
    : 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-500';

  const defaultClass = isDark
    ? 'text-slate-300 hover:bg-slate-800/50'
    : 'text-slate-700 hover:bg-slate-100';

  return (
    <motion.div className={`w-64 min-h-screen p-4 flex flex-col`}>
      
      <div className="flex items-center gap-2 mb-8">
        <Zap className="w-8 h-8 text-amber-400" />
        <span className="text-xl font-bold text-white">TrafficFlowAI</span>
      </div>

      <ul className="space-y-2">
        {sidebarLinks.map(link => (
          <motion.li key={link.path} whileHover={{ x: 8 }}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl font-medium transition-all 
                 ${isActive ? activeClass : defaultClass}`
              }
            >
              {link.icon}
              {link.label}
            </NavLink>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};
