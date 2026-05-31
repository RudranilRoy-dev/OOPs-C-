import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ArrowRight, RotateCcw, CheckCircle2, XCircle, Trophy, Target, Shuffle } from 'lucide-react';
import { quizQuestions } from '../data/assessments';
import { modules } from '../data/modules';
import { ProgressBar, Badge } from './UI';

type QuizMode = 'select' | 'playing' | 'results';

export default function QuizPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const [mode, setMode] = useState<QuizMode>('select');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const filteredQuestions = useMemo(() => {
    if (selectedModule === 'all') return [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 15);
    return quizQuestions.filter(q => q.moduleId === selectedModule);
  }, [selectedModule, mode]);

  const currentQ = filteredQuestions[currentIndex];
  const score = answers.filter(a => a === true).length;
  const totalAnswered = answers.filter(a => a !== null).length;

  const handleAnswer = (ans: string) => {
    if (answered) return;
    setSelectedOption(ans);
    setAnswered(true);
    const correct = ans.toLowerCase().trim() === currentQ.answer.toLowerCase().trim();
    setAnswers(prev => [...prev, correct]);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setAnswered(false);
      setShowExplanation(false);
    } else {
      setMode('results');
    }
  };

  const resetQuiz = () => {
    setMode('select');
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setAnswered(false);
    setShowExplanation(false);
  };

  // Select Mode
  if (mode === 'select') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
            <HelpCircle size={28} className="text-primary-500" /> Quiz System
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Test your knowledge with interactive quizzes</p>
        </div>

        {/* Quiz Type Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button onClick={() => { setSelectedModule('all'); setMode('playing'); }}
            className="group p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg transition-all text-left">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-3">
              <Shuffle size={20} className="text-white" />
            </div>
            <h3 className="font-bold text-gray-800 dark:text-white">Mixed Quiz</h3>
            <p className="text-xs text-gray-500 mt-1">15 random questions from all modules</p>
          </button>
          <button onClick={() => { setSelectedModule('all'); setMode('playing'); }}
            className="group p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg transition-all text-left">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-3">
              <Target size={20} className="text-white" />
            </div>
            <h3 className="font-bold text-gray-800 dark:text-white">Mock Exam</h3>
            <p className="text-xs text-gray-500 mt-1">Simulate the real exam experience</p>
          </button>
        </div>

        {/* Module-wise Quiz */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Module-wise Quiz</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {modules.map(m => {
              const count = quizQuestions.filter(q => q.moduleId === m.id).length;
              return (
                <button key={m.id}
                  onClick={() => { setSelectedModule(m.id); setMode('playing'); }}
                  className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 transition-all text-left"
                  disabled={count === 0}>
                  <span className="text-2xl">{m.icon}</span>
                  <div>
                    <div className="font-semibold text-sm text-gray-800 dark:text-white">{m.title}</div>
                    <div className="text-xs text-gray-500">{count} questions</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Results Mode
  if (mode === 'results') {
    const pct = filteredQuestions.length > 0 ? Math.round((score / filteredQuestions.length) * 100) : 0;
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-6">
          <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${pct >= 70 ? 'bg-green-100 dark:bg-green-900/40' : pct >= 40 ? 'bg-amber-100 dark:bg-amber-900/40' : 'bg-red-100 dark:bg-red-900/40'}`}>
            {pct >= 70 ? <Trophy size={40} className="text-green-500" /> : pct >= 40 ? <Target size={40} className="text-amber-500" /> : <XCircle size={40} className="text-red-500" />}
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
              {pct >= 70 ? 'Excellent!' : pct >= 40 ? 'Good Effort!' : 'Keep Practicing!'}
            </h2>
            <p className="text-gray-500 mt-1">You scored {score} out of {filteredQuestions.length}</p>
          </div>
          <div className="max-w-xs mx-auto">
            <ProgressBar value={score} max={filteredQuestions.length} label="Score" />
          </div>
          <div className="flex justify-center gap-3">
            <button onClick={resetQuiz} className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-semibold text-sm hover:bg-primary-600 transition-colors">
              <RotateCcw size={16} /> Try Again
            </button>
            <button onClick={() => onNavigate('home')} className="px-5 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-semibold text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Playing Mode
  if (!currentQ) return <div className="p-8 text-center">No questions available.</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Progress Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={resetQuiz} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <RotateCcw size={20} />
          </button>
          <div>
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Question {currentIndex + 1}/{filteredQuestions.length}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={16} className="text-green-500" />
          <span className="text-sm font-bold text-green-600 dark:text-green-400">{score}</span>
          <XCircle size={16} className="text-red-500 ml-2" />
          <span className="text-sm font-bold text-red-600 dark:text-red-400">{totalAnswered - score}</span>
        </div>
      </div>
      <ProgressBar value={currentIndex + 1} max={filteredQuestions.length} />

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div key={currentIndex} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
          <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 space-y-5">
            <div className="flex items-center gap-2">
              <Badge variant={currentQ.type === 'mcq' ? 'primary' : currentQ.type === 'true-false' ? 'success' : 'warning'}>
                {currentQ.type === 'mcq' ? 'Multiple Choice' : currentQ.type === 'true-false' ? 'True / False' : 'Fill in the Blank'}
              </Badge>
            </div>

            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">{currentQ.question}</h3>

            {/* MCQ Options */}
            {currentQ.options && (
              <div className="space-y-2">
                {currentQ.options.map((opt, i) => {
                  let cls = 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600';
                  if (answered) {
                    const isCorrect = opt.toLowerCase().trim() === currentQ.answer.toLowerCase().trim();
                    const isSelected = opt === selectedOption;
                    if (isCorrect) cls = 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300';
                    else if (isSelected) cls = 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300';
                  }
                  return (
                    <button key={i} onClick={() => handleAnswer(opt)} disabled={answered}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm ${cls} ${answered ? 'cursor-default' : 'cursor-pointer'}`}>
                      <span className="font-medium text-gray-500 mr-2">{String.fromCharCode(65 + i)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* True/False */}
            {!currentQ.options && currentQ.type === 'true-false' && (
              <div className="flex gap-3">
                {['true', 'false'].map(opt => {
                  let cls = 'border-gray-200 dark:border-gray-700';
                  if (answered) {
                    if (opt === currentQ.answer.toLowerCase()) cls = 'border-green-500 bg-green-50 dark:bg-green-900/30';
                    else if (opt === selectedOption?.toLowerCase()) cls = 'border-red-500 bg-red-50 dark:bg-red-900/30';
                  }
                  return (
                    <button key={opt} onClick={() => handleAnswer(opt)} disabled={answered}
                      className={`flex-1 px-4 py-3 rounded-lg border-2 font-semibold text-sm capitalize transition-all ${cls} ${answered ? 'cursor-default' : 'cursor-pointer hover:border-primary-300'}`}>
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Fill in blank */}
            {currentQ.type === 'fill-blank' && !answered && (
              <div className="space-y-3">
                <input type="text" placeholder="Type your answer..." id="fill-answer"
                  onKeyDown={(e) => { if (e.key === 'Enter') { const val = (e.target as HTMLInputElement).value; if (val) handleAnswer(val); } }}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-primary-500" />
                <button onClick={() => { const input = document.getElementById('fill-answer') as HTMLInputElement; if (input?.value) handleAnswer(input.value); }}
                  className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-semibold hover:bg-primary-600">
                  Submit Answer
                </button>
              </div>
            )}
            {currentQ.type === 'fill-blank' && answered && (
              <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-800">
                <p className="text-sm text-primary-700 dark:text-primary-300"><strong>Correct Answer:</strong> {currentQ.answer}</p>
                {selectedOption && selectedOption.toLowerCase() !== currentQ.answer.toLowerCase() && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1"><strong>Your Answer:</strong> {selectedOption}</p>
                )}
              </div>
            )}

            {/* Explanation */}
            {showExplanation && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-800 dark:text-blue-200"><strong>Explanation:</strong> {currentQ.explanation}</p>
              </motion.div>
            )}

            {/* Next Button */}
            {answered && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end">
                <button onClick={nextQuestion}
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-semibold text-sm hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25">
                  {currentIndex < filteredQuestions.length - 1 ? 'Next Question' : 'See Results'} <ArrowRight size={16} />
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
