import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Key, MessageCircle, HelpCircle, FileText, CheckCircle2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { modules } from '../data/modules';
import { SectionRenderer, MCQCard, VivaCard, ProgressBar, Badge } from './UI';

const tabs = [
  { id: 'theory', label: 'Theory', icon: BookOpen },
  { id: 'keypoints', label: 'Key Points', icon: Key },
  { id: 'viva', label: 'Viva Q&A', icon: MessageCircle },
  { id: 'mcq', label: 'MCQs', icon: HelpCircle },
  { id: 'pyq', label: 'PYQs', icon: FileText },
];

export default function ModuleView({ moduleNumber, onComplete, isCompleted }: { moduleNumber: number; onComplete: (id: string) => void; isCompleted: boolean }) {
  const [activeTab, setActiveTab] = useState('theory');
  const [mcqScore, setMcqScore] = useState({ correct: 0, total: 0 });
  const module = modules.find(m => m.number === moduleNumber);

  if (!module) return <div className="p-8 text-center text-gray-500">Module not found</div>;

  const handleMcqAnswer = (correct: boolean) => {
    setMcqScore(prev => ({ correct: prev.correct + (correct ? 1 : 0), total: prev.total + 1 }));
  };

  const moduleIdx = modules.findIndex(m => m.number === moduleNumber);
  const prevModule = moduleIdx > 0 ? modules[moduleIdx - 1] : null;
  const nextModule = moduleIdx < modules.length - 1 ? modules[moduleIdx + 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Module Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="primary">Module {module.number}</Badge>
            {isCompleted && <Badge variant="success">✓ Completed</Badge>}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
            <span className="text-3xl">{module.icon}</span>
            {module.title}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{module.subtitle}</p>
        </div>
        <button
          onClick={() => onComplete(`module-${module.number}`)}
          className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            isCompleted
              ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 hover:bg-green-200'
              : 'bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/25'
          }`}
        >
          <CheckCircle2 size={16} />
          {isCompleted ? 'Done' : 'Mark Done'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-x-auto no-scrollbar">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}>
              <Icon size={14} />
              {tab.label}
              {tab.id === 'mcq' && module.mcqs.length > 0 && (
                <span className="text-[10px] bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 px-1.5 py-0.5 rounded-full">{module.mcqs.length}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {/* Theory Tab */}
        {activeTab === 'theory' && (
          <div className="space-y-6">
            {module.sections.map((section, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
                  <h3 className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center font-bold">{i + 1}</span>
                    {section.title}
                  </h3>
                </div>
                <div className="p-5">
                  <SectionRenderer blocks={section.blocks} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Key Points Tab */}
        {activeTab === 'keypoints' && (
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
            <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Key size={18} className="text-primary-500" /> Quick Revision Points
            </h3>
            <div className="space-y-3">
              {module.keyPoints.map((point, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-primary-50/50 dark:bg-primary-950/20">
                  <Sparkles size={16} className="text-primary-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700 dark:text-gray-300">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Viva Tab */}
        {activeTab === 'viva' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <MessageCircle size={18} className="text-primary-500" /> Viva Questions
              </h3>
              <Badge variant="primary">{module.vivaQuestions.length} questions</Badge>
            </div>
            {module.vivaQuestions.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                <VivaCard q={v.q} a={v.a} />
              </motion.div>
            ))}
          </div>
        )}

        {/* MCQ Tab */}
        {activeTab === 'mcq' && (
          <div className="space-y-4">
            {module.mcqs.length === 0 ? (
              <div className="text-center py-8 text-gray-500">No MCQs available for this module yet.</div>
            ) : (
              <>
                {mcqScore.total > 0 && (
                  <div className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Quiz Progress</span>
                      <span className="text-sm font-bold text-primary-500">{mcqScore.correct}/{mcqScore.total}</span>
                    </div>
                    <ProgressBar value={mcqScore.correct} max={mcqScore.total} />
                  </div>
                )}
                <div className="space-y-3">
                  {module.mcqs.map((mcq, i) => (
                    <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                      <MCQCard mcq={mcq} onAnswer={handleMcqAnswer} />
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* PYQ Tab */}
        {activeTab === 'pyq' && (
          <div className="space-y-3">
            {module.pyqs.length === 0 ? (
              <div className="text-center py-8 text-gray-500">No PYQs linked to this module yet.</div>
            ) : (
              module.pyqs.map((pyq, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                  className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="danger">{pyq.year}</Badge>
                        <Badge variant="primary">{pyq.marks} marks</Badge>
                      </div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{pyq.q}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </motion.div>

      {/* Module Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
        {prevModule ? (
          <button onClick={() => { window.scrollTo(0, 0); }} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 transition-colors">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">{prevModule.title}</span><span className="sm:hidden">Previous</span>
          </button>
        ) : <div />}
        {nextModule ? (
          <button onClick={() => { window.scrollTo(0, 0); }} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 transition-colors">
            <span className="hidden sm:inline">{nextModule.title}</span><span className="sm:hidden">Next</span> <ArrowRight size={16} />
          </button>
        ) : <div />}
      </div>
    </div>
  );
}
