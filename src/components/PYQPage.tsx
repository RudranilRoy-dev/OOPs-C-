import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, TrendingUp, AlertTriangle, CheckCircle2, BookOpen, ChevronDown, Star, Target, Clock, Sparkles } from 'lucide-react';
import { pyqQuestions, pyqAnalysis } from '../data/assessments';
import { CodeBlock, Badge, Accordion } from './UI';

type PYQTab = 'analysis' | 'questions' | 'high-prob';

export default function PYQPage() {
  const [tab, setTab] = useState<PYQTab>('analysis');

  const importanceColor = { high: 'text-red-500 bg-red-50 dark:bg-red-950/30', medium: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30', low: 'text-gray-500 bg-gray-50 dark:bg-gray-950/30' };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
          <FileText size={28} className="text-red-500" /> PYQ Analysis
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Previous Year Questions with solutions, analysis, and marking scheme</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
        {[
          { id: 'analysis' as const, label: 'Topic Analysis', icon: TrendingUp },
          { id: 'questions' as const, label: 'All PYQs', icon: FileText },
          { id: 'high-prob' as const, label: 'High Probability', icon: Target },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium transition-all flex-1 justify-center ${
              tab === t.id ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}>
            <t.icon size={14} /> {t.label}
          </button>
        ))}
      </div>

      {/* Analysis Tab */}
      {tab === 'analysis' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-xl border border-red-200 dark:border-red-800">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">{pyqAnalysis.filter(p => p.importance === 'high').length}</div>
              <div className="text-xs text-red-500">High Priority Topics</div>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-800">
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{pyqAnalysis.filter(p => p.importance === 'medium').length}</div>
              <div className="text-xs text-amber-500">Medium Priority</div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">{pyqQuestions.length}</div>
              <div className="text-xs text-gray-500">Total PYQs Analyzed</div>
            </div>
          </div>

          {/* Frequency Chart */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
            <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-primary-500" /> Topic Frequency
            </h3>
            <div className="space-y-3">
              {pyqAnalysis.map((topic, i) => {
                const maxCount = Math.max(...pyqAnalysis.map(t => t.count));
                const pct = Math.round((topic.count / maxCount) * 100);
                return (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{topic.topic}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Asked {topic.count} times</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${importanceColor[topic.importance]}`}>
                          {topic.importance.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: i * 0.1 }}
                        className={`h-full rounded-full ${topic.importance === 'high' ? 'bg-red-500' : topic.importance === 'medium' ? 'bg-amber-500' : 'bg-gray-400'}`} />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Questions Tab */}
      {tab === 'questions' && (
        <div className="space-y-4">
          {pyqQuestions.map((pyq) => (
            <Accordion key={pyq.id} title={`[${pyq.year}] ${pyq.question}`} icon={<Badge variant={pyq.type === 'theory' ? 'primary' : 'success'}>{pyq.marks}m</Badge>}>
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-bold uppercase text-gray-400 mb-1">Concept Required</div>
                  <Badge variant="primary">{pyq.conceptRequired}</Badge>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-gray-400 mb-1">Model Answer</div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">{pyq.answer}</p>
                </div>
                {pyq.code && <CodeBlock title="Code Solution" code={pyq.code} output={pyq.output} />}
                <div>
                  <div className="text-xs font-bold uppercase text-gray-400 mb-1">Marking Scheme</div>
                  <ul className="space-y-1">
                    {pyq.markingScheme.map((m, j) => (
                      <li key={j} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2">
                        <CheckCircle2 size={12} className="text-green-500 shrink-0 mt-0.5" /> {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-amber-500 mb-1 flex items-center gap-1">
                    <AlertTriangle size={12} /> Common Mistakes
                  </div>
                  <ul className="space-y-1">
                    {pyq.commonMistakes.map((m, j) => (
                      <li key={j} className="text-xs text-red-600 dark:text-red-400 flex items-start gap-2">
                        <span>•</span> {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-blue-500 mb-1 flex items-center gap-1">
                    <BookOpen size={12} /> Similar Questions
                  </div>
                  <ul className="space-y-1">
                    {pyq.similarQuestions.map((q, j) => (
                      <li key={j} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2">
                        <ChevronDown size={12} className="text-primary-500 shrink-0 mt-0.5" /> {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Accordion>
          ))}
        </div>
      )}

      {/* High Probability Tab */}
      {tab === 'high-prob' && (
        <div className="space-y-4">
          <div className="p-5 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl text-white">
            <div className="flex items-center gap-2 text-red-100 text-sm mb-2"><Star size={18} /> High Probability Questions</div>
            <h2 className="text-xl font-extrabold">70%+ Exam Coverage</h2>
            <p className="text-red-100 text-sm mt-1">Based on analysis of previous year papers, these questions have the highest probability of appearing.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pyqAnalysis.filter(p => p.importance === 'high').map((topic, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/40 flex items-center justify-center shrink-0">
                    <Sparkles size={16} className="text-red-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-800 dark:text-white">{topic.topic}</h4>
                    <p className="text-xs text-gray-500 mt-1">Asked in: {topic.years.join(', ')}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="danger">{topic.count} times asked</Badge>
                      <Badge variant="success">High Priority</Badge>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
            <h3 className="font-bold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
              <Clock size={18} className="text-primary-500" /> Must-Write Programs
            </h3>
            <div className="space-y-2">
              {[
                'Complex number addition using operator overloading (+ and <<)',
                'Constructor types — Default, Parameterized, Copy in one program',
                'Single Inheritance — Person → Student with grade calculation',
                'Friend function accessing two different classes',
                'Abstract class Shape → Circle, Rectangle with virtual area()',
                'Class template for Stack with push, pop, display',
                'Matrix class with operator overloading (+, *, <<)',
                'Virtual function demonstrating runtime polymorphism',
              ].map((prog, i) => (
                <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <span className="w-5 h-5 rounded bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{prog}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
