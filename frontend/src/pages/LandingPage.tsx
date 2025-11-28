import { motion } from 'framer-motion';
import { TrafficCone, Brain, Timer, Camera, ArrowRight, Zap, BarChart3, Smartphone } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  const { isDark } = useTheme();

  const bgClass = isDark
    ? 'bg-black'
    : 'bg-gradient-to-br from-slate-50 via-white to-slate-100';

  const textPrimaryClass = isDark ? 'text-white' : 'text-slate-900';
  const textSecondaryClass = isDark ? 'text-slate-400' : 'text-slate-600';
  const cardBgClass = isDark
    ? 'bg-slate-950/50 border-slate-800/50'
    : 'bg-white/50 border-slate-200/50';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      <nav className={`px-6 py-5 flex justify-between items-center backdrop-blur-lg transition-all duration-300 ${
        isDark
          ? 'border-b border-slate-800/30 bg-black/30'
          : 'border-b border-slate-200/30 bg-white/30'
      }`}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <TrafficCone className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className={`text-xl font-bold ${textPrimaryClass} block leading-none`}>
              SmartTraffic
            </span>
            <span className="text-xs text-emerald-400">AI Control</span>
          </div>
        </motion.div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className={`px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-emerald-500/30 flex items-center gap-2`}
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-20"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="text-emerald-400 font-semibold text-lg">Intelligent Traffic Management</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className={`text-7xl lg:text-8xl font-black ${textPrimaryClass} mb-8 leading-tight`}
          >
            Control Traffic with
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent"> AI</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className={`text-xl lg:text-2xl ${textSecondaryClass} max-w-3xl mx-auto mb-12 leading-relaxed`}
          >
            Real-time computer vision analysis optimizes traffic flow automatically. Reduce congestion, save time, and improve city mobility.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-lg rounded-lg font-bold shadow-2xl hover:shadow-emerald-500/50 transition-all"
            >
              Start Free Trial
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 text-lg rounded-lg font-bold transition-all`}
            >
              Watch Demo
            </motion.button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className={`mt-16 p-8 rounded-2xl backdrop-blur-lg ${cardBgClass} border inline-block`}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-left">
                <p className={`text-sm font-semibold ${textSecondaryClass}`}>Trusted by</p>
                <p className={`${textPrimaryClass} font-bold`}>200+ Cities Worldwide</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {[
            {
              icon: Camera,
              title: 'Live Monitoring',
              description: 'Real-time camera feeds from all lanes',
              color: 'from-blue-500 to-cyan-500',
              stats: '99.9%',
              label: 'Uptime',
            },
            {
              icon: Brain,
              title: 'AI Analysis',
              description: 'Advanced computer vision detection',
              color: 'from-emerald-500 to-teal-500',
              stats: '500ms',
              label: 'Response Time',
            },
            {
              icon: Timer,
              title: 'Smart Timing',
              description: 'Dynamic signal duration adjustment',
              color: 'from-orange-500 to-red-500',
              stats: '40%',
              label: 'Traffic Reduction',
            },
            {
              icon: BarChart3,
              title: 'Analytics',
              description: 'Detailed traffic insights & reports',
              color: 'from-purple-500 to-pink-500',
              stats: '24/7',
              label: 'Monitoring',
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`rounded-2xl p-6 backdrop-blur-lg ${cardBgClass} border transition-all hover:border-emerald-500/50 group`}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className={`text-lg font-bold ${textPrimaryClass} mb-2`}>{feature.title}</h3>
              <p className={`${textSecondaryClass} text-sm mb-4`}>{feature.description}</p>
              <div className={`pt-4 border-t ${isDark ? 'border-emerald-500/20' : 'border-emerald-500/10'}`}>
                <p className="text-emerald-400 font-bold text-lg">{feature.stats}</p>
                <p className={`${textSecondaryClass} text-xs`}>{feature.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`rounded-3xl p-12 lg:p-16 backdrop-blur-lg ${cardBgClass} border mb-24`}
        >
          <motion.h2
            variants={itemVariants}
            className={`text-4xl lg:text-5xl font-black ${textPrimaryClass} mb-4 text-center`}
          >
            How It Works
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className={`text-center ${textSecondaryClass} text-lg mb-12`}
          >
            Three simple steps to optimize your traffic
          </motion.p>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                step: '01',
                title: 'Capture',
                description: 'Upload images or connect live camera feeds from all traffic lanes',
                icon: Camera,
              },
              {
                step: '02',
                title: 'Analyze',
                description: 'AI processes traffic density using advanced computer vision technology',
                icon: Brain,
              },
              {
                step: '03',
                title: 'Optimize',
                description: 'Automatically adjust signals with optimal green light duration',
                icon: Zap,
              },
            ].map((item, idx) => (
              <motion.div key={item.step} variants={itemVariants} className="relative">
                <div className="flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-3xl font-black mb-6 shadow-lg shadow-emerald-500/30`}
                  >
                    {item.step}
                  </motion.div>
                  <h3 className={`text-2xl font-bold ${textPrimaryClass} mb-3 text-center`}>{item.title}</h3>
                  <p className={`${textSecondaryClass} text-center text-sm leading-relaxed`}>{item.description}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-20 -right-4">
                    <ArrowRight className={`w-8 h-8 ${isDark ? 'text-slate-700' : 'text-slate-300'}`} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-24"
        >
          <motion.h2
            variants={itemVariants}
            className={`text-4xl lg:text-5xl font-black ${textPrimaryClass} mb-12 text-center`}
          >
            Why Choose SmartTraffic?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Real-Time Optimization',
                description: 'Instant analysis and signal adjustment based on live traffic conditions',
                icon: Zap,
              },
              {
                title: 'Mobile Ready',
                description: 'Monitor and control traffic from anywhere on your device',
                icon: Smartphone,
              },
              {
                title: 'Advanced Analytics',
                description: 'Deep insights into traffic patterns and predictive analytics',
                icon: BarChart3,
              },
              {
                title: 'Easy Integration',
                description: 'Seamlessly integrate with existing traffic management systems',
                icon: TrafficCone,
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                whileHover={{ x: 5 }}
                className={`rounded-2xl p-8 backdrop-blur-lg ${cardBgClass} border transition-all hover:border-emerald-500/50 flex gap-4`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${textPrimaryClass} mb-2`}>{item.title}</h3>
                  <p className={`${textSecondaryClass} text-sm`}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`rounded-3xl p-12 lg:p-16 backdrop-blur-lg ${cardBgClass} border text-center mb-24`}
        >
          <h2 className={`text-4xl lg:text-5xl font-black ${textPrimaryClass} mb-6`}>
            Ready to Transform Traffic?
          </h2>
          <p className={`${textSecondaryClass} text-xl mb-8 max-w-2xl mx-auto`}>
            Join hundreds of cities reducing congestion and improving urban mobility
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-lg rounded-lg font-bold shadow-2xl hover:shadow-emerald-500/50 transition-all"
          >
            Get Started Free
          </motion.button>
        </motion.section>
      </div>

      <footer className={`border-t transition-colors duration-300 ${
        isDark
          ? 'border-slate-800/30 bg-black/30'
          : 'border-slate-200/30 bg-white/30'
      } py-8`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className={`${textSecondaryClass}`}>
            &copy; 2025 SmartTraffic AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
