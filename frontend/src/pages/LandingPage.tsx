import { motion } from 'framer-motion';
import { TrafficCone, Brain, Timer, Camera, ArrowRight, Zap, BarChart3, Smartphone, PackageCheck, ScrollText, Play, CheckCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle'; 

// --- 1. Data Definitions (Clean and central) ---
const FEATURE_CARDS = [
  {
    icon: Camera,
    title: 'Live Monitoring',
    description: 'Real-time camera feeds from all lanes, 24/7.',
    // Color change: blue/cyan -> blue/indigo
    color: 'from-blue-600 to-indigo-600', 
    stats: '99.9%',
    label: 'Uptime',
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    description: 'Advanced computer vision detection in under 500ms.',
    // Color change: emerald/teal -> violet/indigo
    color: 'from-violet-500 to-indigo-500', 
    stats: '500ms',
    label: 'Response Time',
  },
  {
    icon: Timer,
    title: 'Smart Timing',
    description: 'Dynamic signal duration adjustment reduces city congestion.',
    // Color change: orange/red -> rose/pink
    color: 'from-rose-500 to-pink-500', 
    stats: '40%',
    label: 'Traffic Reduction',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Detailed traffic insights and predictive modeling reports.',
    // Color change: purple/pink -> fuchsia/purple
    color: 'from-fuchsia-500 to-purple-500', 
    stats: '24/7',
    label: 'Monitoring',
  },
];

const WORK_STEPS = [
  {
    step: '01',
    title: 'Capture',
    description: 'Connect live camera feeds or upload images from all traffic lanes.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Analyze',
    description: 'AI processes traffic density using computer vision technology in real-time.',
    icon: Brain,
  },
  {
    step: '03',
    title: 'Optimize',
    description: 'Automatically adjust signals with optimal green light duration for flow.',
    icon: Zap,
  },
];

const VALUE_PROPOSITIONS = [
  {
    title: 'Real-Time Optimization',
    description: 'Instant analysis and signal adjustment based on live traffic conditions.',
    icon: Zap,
  },
  {
    title: 'Mobile Ready Control', 
    description: 'Monitor and manage traffic operations from anywhere on your device.',
    icon: Smartphone,
  },
  {
    title: 'Advanced Analytics',
    description: 'Deep insights into traffic patterns and predictive analytics for planning.',
    icon: BarChart3,
  },
  {
    title: 'Easy Integration',
    description: 'Seamlessly integrate with existing physical and digital traffic management systems.',
    icon: TrafficCone,
  },
];

// --- 2. Custom Hook for Styles (Cleanup) ---
const useStyles = (isDark) => {
    const bg = isDark
        ? 'bg-black'
        : 'bg-gradient-to-br from-slate-50 via-white to-slate-100';
    const textPrimary = isDark ? 'text-white' : 'text-slate-900';
    const textSecondary = isDark ? 'text-slate-400' : 'text-slate-600';
    const cardBg = isDark
        ? 'bg-slate-950/50 border-slate-800/50'
        : 'bg-white/50 border-slate-200/50';
    
    // PRIMARY COLOR CHANGE: violet/indigo
    const accentColor = 'violet-500'; 
    const accentHover = 'violet-600';
    const accentLight = 'violet-400';

    // Button classes updated with new colors
    const primaryButton = `px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-lg rounded-lg font-bold shadow-2xl hover:shadow-violet-600/50 transition-all`;
    const secondaryButton = `px-8 py-4 border-2 border-violet-600 text-violet-500 hover:bg-violet-600/10 text-lg rounded-lg font-bold transition-all`;

    return { bg, textPrimary, textSecondary, cardBg, primaryButton, secondaryButton, accentColor, accentHover, accentLight };
};

// --- 3. Animation Variants ---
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

// --- 4. Main Component ---
export const LandingPage = () => {
    const { isDark } = useTheme();
    const style = useStyles(isDark); // Use the custom hook

    const onGetStarted = () => {
        window.location.href = '/auth';
    };

    const trafficReductionStat = FEATURE_CARDS.find(f => f.label === 'Traffic Reduction')?.stats || '40%';
    const responseTimeStat = FEATURE_CARDS.find(f => f.label === 'Response Time')?.stats || '500ms';

    return (
        <div className={`min-h-screen ${style.bg} transition-colors duration-300`}>
            {/* --- Sticky Navigation --- */}
            <nav className={`sticky top-0 z-50 px-6 py-5 flex justify-between items-center backdrop-blur-lg transition-all duration-300 ${
                isDark
                    ? 'border-b border-slate-800/30 bg-black/30'
                    : 'border-b border-slate-200/30 bg-white/30'
            }`} aria-label="Main navigation">
                
                {/* Logo/Branding */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${style.accentLight} to-indigo-500 flex items-center justify-center`}>
                        <TrafficCone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <span className={`text-xl font-bold ${style.textPrimary} block leading-none`}>
                            Traffic Flow
                        </span>
                    </div>
                </motion.div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onGetStarted}
                        className={`px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-violet-600/30 flex items-center gap-2`}
                        aria-label="Get Started with SmartTraffic"
                    >
                        Get Started
                        <ArrowRight className="w-4 h-4" />
                    </motion.button>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
                {/* --- Hero Section --- */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center mb-16"
                >
                    {/* Subheading: Added key benefits */}
                    <motion.div variants={itemVariants} className="mb-6">
                        <span className={`text-${style.accentLight} font-semibold text-lg inline-flex items-center gap-2`}>
                           <CheckCircle className='w-5 h-5'/> Reduced Congestion by **{trafficReductionStat}**
                        </span>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        variants={itemVariants}
                        className={`text-6xl md:text-7xl lg:text-8xl font-black ${style.textPrimary} mb-8 leading-tight`}
                    >
                        Intelligent Traffic Flow with
                        {/* Gradient change applied here */}
                        <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent"> Real-Time AI</span>
                    </motion.h1>

                    {/* Value Proposition */}
                    <motion.p
                        variants={itemVariants}
                        className={`text-xl lg:text-2xl ${style.textSecondary} max-w-3xl mx-auto mb-12 leading-relaxed`}
                    >
                        Leverage **{responseTimeStat}** computer vision analysis to automatically optimize signal timing. Improve city mobility and save valuable commuter time.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onGetStarted}
                            className={style.primaryButton}
                        >
                            Start Free Now
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="button" 
                            className={style.secondaryButton}
                            aria-label="Watch a demonstration video of SmartTraffic"
                        >
                           <Play className='w-5 h-5 inline mr-1'/> Watch Demo
                        </motion.button>
                    </motion.div>
                </motion.div>
                
                {/* Trust Signal moved below hero image */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex justify-center mb-24"
                >
                    <div className={`p-8 rounded-2xl backdrop-blur-lg ${style.cardBg} border inline-block`}>
                        <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center`}>
                                <Zap className={`w-6 h-6 text-${style.accentLight}`} />
                            </div>
                            <div className="text-left">
                                <p className={`text-sm font-semibold ${style.textSecondary}`}>Trusted by</p>
                                <p className={`${style.textPrimary} font-bold`}>200+ Cities Worldwide</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* --- Feature Stats Section --- */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
                >
                    {FEATURE_CARDS.map((feature) => (
                        <motion.div
                            key={feature.title}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className={`rounded-2xl p-6 backdrop-blur-lg ${style.cardBg} border transition-all hover:border-violet-500/50 group`}
                        >
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                <feature.icon className="w-7 h-7 text-white" />
                            </div>
                            <h3 className={`text-lg font-bold ${style.textPrimary} mb-2`}>{feature.title}</h3>
                            <p className={`${style.textSecondary} text-sm mb-4`}>{feature.description}</p>
                            <div className={`pt-4 border-t ${isDark ? 'border-violet-500/20' : 'border-violet-500/10'}`}>
                                <p className={`font-bold text-xl text-${style.accentLight}`}>{feature.stats}</p>
                                <p className={`${style.textSecondary} text-xs`}>{feature.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <hr className={`max-w-xl mx-auto mb-24 ${isDark ? 'border-slate-800' : 'border-slate-200'}`} />

                {/* --- How It Works Section --- */}
                <motion.section
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`rounded-3xl p-12 lg:p-16 backdrop-blur-lg ${style.cardBg} border mb-24`}
                    aria-labelledby="how-it-works-heading"
                >
                    <motion.h2
                        id="how-it-works-heading"
                        variants={itemVariants}
                        className={`text-4xl lg:text-5xl font-black ${style.textPrimary} mb-4 text-center`}
                    >
                        How SmartTraffic Works
                    </motion.h2>
                    <motion.p
                        variants={itemVariants}
                        className={`text-center ${style.textSecondary} text-lg mb-12`}
                    >
                        Three simple steps to implement and optimize your city's traffic flow.
                    </motion.p>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {WORK_STEPS.map((item, idx) => (
                            <motion.div key={item.step} variants={itemVariants} className="relative">
                                <div className="flex flex-col items-center">
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        // Step icon background updated
                                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-black mb-6 shadow-lg shadow-violet-600/30`}
                                    >
                                        {item.step}
                                    </motion.div>
                                    <h3 className={`text-2xl font-bold ${style.textPrimary} mb-3 text-center`}>{item.title}</h3>
                                    <p className={`${style.textSecondary} text-center text-sm leading-relaxed`}>{item.description}</p>
                                </div>
                                {idx < WORK_STEPS.length - 1 && (
                                    <div className="hidden md:block absolute top-20 right-[-4%] transform -translate-x-1/2">
                                        <ArrowRight className={`w-8 h-8 ${isDark ? 'text-slate-700' : 'text-slate-300'}`} />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.section>

                {/* --- Value Prop Section --- */}
                <motion.section
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="mb-24"
                    aria-labelledby="why-choose-heading"
                >
                    <motion.h2
                        id="why-choose-heading"
                        variants={itemVariants}
                        className={`text-4xl lg:text-5xl font-black ${style.textPrimary} mb-12 text-center`}
                    >
                        Why Choose SmartTraffic?
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {VALUE_PROPOSITIONS.map((item) => (
                            <motion.div
                                key={item.title}
                                variants={itemVariants}
                                whileHover={{ x: 5 }}
                                className={`rounded-2xl p-8 backdrop-blur-lg ${style.cardBg} border transition-all hover:border-violet-500/50 flex gap-4`}
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center flex-shrink-0`}>
                                    <item.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className={`text-lg font-bold ${style.textPrimary} mb-2`}>{item.title}</h3>
                                    <p className={`${style.textSecondary} text-sm`}>{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* --- Final CTA Section --- */}
                <motion.section
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`rounded-3xl p-12 lg:p-16 backdrop-blur-lg ${style.cardBg} border text-center mb-24`}
                    aria-labelledby="final-cta-heading"
                >
                    <h2 id="final-cta-heading" className={`text-4xl lg:text-5xl font-black ${style.textPrimary} mb-6`}>
                        Ready to Transform Traffic?
                    </h2>
                    <p className={`${style.textSecondary} text-xl mb-8 max-w-2xl mx-auto`}>
                        Join hundreds of cities reducing congestion and improving urban mobility today.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onGetStarted}
                        className={style.primaryButton.replace('py-4', 'py-4').replace('px-8', 'px-10')} 
                        aria-label="Start your free trial now"
                    >
                        Get Started Free
                    </motion.button>
                </motion.section>
            </div>

            {/* --- Footer --- */}
            <footer className={`border-t transition-colors duration-300 ${
                isDark
                    ? 'border-slate-800/30 bg-black/30'
                    : 'border-slate-200/30 bg-white/30'
            } py-8`} role="contentinfo">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="flex justify-center gap-6 mb-4">
                        <a href="/privacy" className={`text-sm ${style.textSecondary} hover:text-violet-400 transition-colors flex items-center gap-1`}>
                            <ScrollText className='w-4 h-4'/> Privacy Policy
                        </a>
                        <a href="/terms" className={`text-sm ${style.textSecondary} hover:text-violet-400 transition-colors flex items-center gap-1`}>
                            <PackageCheck className='w-4 h-4'/> Terms of Service
                        </a>
                    </div>
                    <p className={`${style.textSecondary} text-sm`}>
                        &copy; 2025 SmartTraffic AI. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};