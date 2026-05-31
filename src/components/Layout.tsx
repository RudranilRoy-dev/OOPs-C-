import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, BookOpen, Lock, Eye, Wrench, MousePointer, Users, Zap, 
  GitBranch, RefreshCcw, Layers, Code2, FileText, HelpCircle, 
  RotateCcw, PenTool, Sun, Moon, Menu, X, Search, ChevronRight,
  BookMarked, Trophy, Clock, GraduationCap, Sparkles
} from 'lucide-react';
import { modules } from '../data/modules';

const navItems = [
  { id: 'home', label: 'Dashboard', icon: Home },
  ...modules.map(m => ({
    id: `module-${m.number}`,
    label: m.title,
    icon: getModuleIcon(m.number),
    subtitle: m.subtitle,
  })),
  { id: 'programs', label: 'Programs', icon: Code2 },
  { id: 'pyq', label: 'PYQ Analysis', icon: FileText },
  { id: 'quiz', label: 'Quiz System', icon: HelpCircle },
  { id: 'revision', label: 'Revision', icon: RotateCcw },
  { id: 'exam-tips', label: 'Exam Writing', icon: PenTool },
];

function getModuleIcon(n: number) {
  const icons: Record<number, any> = {
    1: BookOpen, 2: Lock, 3: Eye, 4: Wrench, 5: MousePointer, 6: Users,
    7: Zap, 8: GitBranch, 9: RefreshCcw, 10: Layers, 11: FileText,
  };
  return icons[n] || BookOpen;
}

export default function Layout({ currentPage, onNavigate, children, darkMode, onToggleDark, completedTopics }: {
  currentPage: string;
  onNavigate: (page: string) => void;
  children: React.ReactNode;
  darkMode: boolean;
  onToggleDark: () => void;
  completedTopics: string[];
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const totalTopics = modules.length * 3 + 4;
  const progress = Math.min(100, Math.round((completedTopics.length / totalTopics) * 100));

  useEffect(() => {
    setSidebarOpen(false);
  }, [currentPage]);

  const filteredNav = searchQuery
    ? navItems.filter(n => n.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : navItems;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
            <GraduationCap size={22} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-800 dark:text-white text-sm leading-tight">OOP C++</h1>
            <p className="text-[10px] text-gray-500 dark:text-gray-400">Semester IV Prep</p>
          </div>
        </div>
        {/* Progress */}
        <div className="mt-3">
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-gray-500">Progress</span>
            <span className="font-bold text-primary-500">{progress}%</span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-2">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search modules..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5 no-scrollbar">
        {filteredNav.map((item) => {
          const isActive = currentPage === item.id;
          const Icon = item.icon;
          const moduleNum = item.id.startsWith('module-') ? parseInt(item.id.split('-')[1]) : null;
          const isCompleted = moduleNum ? completedTopics.includes(`module-${moduleNum}`) : false;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 group ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              <Icon size={16} className={`shrink-0 ${isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`} />
              <span className="text-xs font-medium truncate flex-1">{item.label}</span>
              {isCompleted && <Sparkles size={12} className="text-green-500 shrink-0" />}
              {isActive && <ChevronRight size={14} className="text-primary-400 shrink-0" />}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700/50 space-y-2">
        <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800">
          <span className="text-xs text-gray-500">Theme</span>
          <button onClick={onToggleDark} className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-gray-600" />}
          </button>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-primary-50 to-accent-500/5 dark:from-primary-950/30 dark:to-accent-500/5">
          <Trophy size={14} className="text-primary-500" />
          <span className="text-[10px] text-gray-600 dark:text-gray-400">{completedTopics.length} topics completed</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: 'spring', damping: 25, stiffness: 300 }} className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 z-50 lg:hidden shadow-2xl">
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="shrink-0 h-14 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} className="text-gray-600 dark:text-gray-400" />}
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <BookMarked size={14} />
              <span>Semester IV</span>
              <ChevronRight size={12} />
              <span className="text-gray-800 dark:text-gray-200 font-medium">
                {navItems.find(n => n.id === currentPage)?.label || 'Dashboard'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onToggleDark} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-gray-600" />}
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-950/40">
              <Clock size={14} className="text-primary-500" />
              <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">Exam Ready</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="min-h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
