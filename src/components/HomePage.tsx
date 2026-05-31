import { motion } from 'framer-motion';
import { BookOpen, Code2, FileText, HelpCircle, RotateCcw, PenTool, ArrowRight, Sparkles, Target, Clock, Trophy, Zap, CheckCircle2, TrendingUp } from 'lucide-react';
import { modules } from '../data/modules';
import { ProgressBar } from './UI';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } }
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function HomePage({ onNavigate, completedTopics }: { onNavigate: (p: string) => void; completedTopics: string[] }) {
  const totalModules = modules.length;
  const completedModules = completedTopics.filter(t => t.startsWith('module-')).length;
  const progress = Math.round((completedModules / totalModules) * 100);

  const quickLinks = [
    { id: 'pyq', label: 'PYQ Analysis', icon: FileText, color: 'from-red-500 to-orange-500', desc: 'Previous year papers' },
    { id: 'quiz', label: 'Quiz System', icon: HelpCircle, color: 'from-blue-500 to-cyan-500', desc: 'Test yourself' },
    { id: 'revision', label: 'Quick Revision', icon: RotateCcw, color: 'from-green-500 to-emerald-500', desc: 'Flash cards & more' },
    { id: 'exam-tips', label: 'Exam Writing', icon: PenTool, color: 'from-purple-500 to-pink-500', desc: 'Score maximum marks' },
  ];

  const moduleColors = [
    'from-blue-500 to-blue-600', 'from-green-500 to-green-600', 'from-purple-500 to-purple-600',
    'from-orange-500 to-orange-600', 'from-cyan-500 to-cyan-600', 'from-pink-500 to-pink-600',
    'from-yellow-500 to-yellow-600', 'from-indigo-500 to-indigo-600', 'from-red-500 to-red-600',
    'from-teal-500 to-teal-600', 'from-violet-500 to-violet-600',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 p-6 sm:p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-primary-200 text-sm mb-2">
            <Sparkles size={16} />
            <span>Semester IV Examination Prep</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 leading-tight">
            Object Oriented Programming<br />
            <span className="text-primary-200">using C++</span>
          </h1>
          <p className="text-primary-100 max-w-xl text-sm sm:text-base mb-6">
            Your complete exam preparation platform — PYQ-oriented notes, programs, quizzes, and revision materials designed to maximize your marks.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => onNavigate('module-1')} className="flex items-center gap-2 px-5 py-2.5 bg-white text-primary-700 rounded-xl font-semibold text-sm hover:bg-primary-50 transition-colors shadow-lg">
              Start Learning <ArrowRight size={16} />
            </button>
            <button onClick={() => onNavigate('revision')} className="flex items-center gap-2 px-5 py-2.5 bg-white/15 text-white rounded-xl font-semibold text-sm hover:bg-white/25 transition-colors backdrop-blur">
              Quick Revision <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {[
          { icon: BookOpen, label: 'Modules', value: totalModules, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/30' },
          { icon: Code2, label: 'Programs', value: 16, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-950/30' },
          { icon: Target, label: 'PYQs', value: 10, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/30' },
          { icon: Trophy, label: 'Progress', value: `${progress}%`, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/30' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
            className={`p-4 rounded-xl ${stat.bg} border border-gray-100 dark:border-gray-800`}>
            <stat.icon size={20} className={stat.color} />
            <div className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Overall Progress */}
      {completedModules > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-primary-500" />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Overall Progress</span>
          </div>
          <ProgressBar value={completedModules} max={totalModules} />
        </motion.div>
      )}

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <Zap size={18} className="text-amber-500" /> Quick Access
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickLinks.map((link, i) => (
            <motion.button key={link.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}
              onClick={() => onNavigate(link.id)}
              className="group p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-700 transition-all text-left">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-3 shadow-lg`}>
                <link.icon size={20} className="text-white" />
              </div>
              <div className="font-semibold text-sm text-gray-800 dark:text-white">{link.label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{link.desc}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modules Grid */}
      <div>
        <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <BookOpen size={18} className="text-primary-500" /> All Modules
        </h2>
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {modules.map((m, i) => {
            const isCompleted = completedTopics.includes(`module-${m.number}`);
            return (
              <motion.button key={m.id} variants={item}
                onClick={() => onNavigate(`module-${m.number}`)}
                className="group text-left p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-700 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${moduleColors[i % moduleColors.length]} flex items-center justify-center text-2xl shadow-lg`}>
                    {m.icon}
                  </div>
                  <div className="flex items-center gap-1">
                    {isCompleted && <CheckCircle2 size={16} className="text-green-500" />}
                    <span className="text-xs font-medium text-gray-400">M{m.number}</span>
                  </div>
                </div>
                <h3 className="font-bold text-gray-800 dark:text-white text-sm group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{m.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{m.subtitle}</p>
                <div className="flex items-center gap-3 mt-3 text-[10px] text-gray-400">
                  <span>{m.sections.length} sections</span>
                  <span>•</span>
                  <span>{m.mcqs.length} MCQs</span>
                  <span>•</span>
                  <span>{m.pyqs.length} PYQs</span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Night Before Exam Banner */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="p-5 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0">
            <Clock size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-purple-800 dark:text-purple-200 text-sm">Night Before Exam?</h3>
            <p className="text-xs text-purple-600 dark:text-purple-400 mt-0.5">Use our quick revision flashcards, cheat sheets, and high-probability questions to maximize last-minute preparation.</p>
          </div>
          <button onClick={() => onNavigate('revision')} className="ml-auto shrink-0 px-4 py-2 bg-purple-600 text-white rounded-lg text-xs font-semibold hover:bg-purple-700 transition-colors">
            Revise Now
          </button>
        </div>
      </motion.div>
    </div>
  );
}
