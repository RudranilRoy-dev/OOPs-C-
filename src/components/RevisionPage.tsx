import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Clock, Zap, Brain, BookOpen, Sparkles, ChevronRight, ChevronLeft, FileText } from 'lucide-react';
import { revisionCards } from '../data/assessments';
import { modules } from '../data/modules';
import { FlashCard } from './UI';

type RevisionMode = 'select' | 'flashcards' | 'cheatsheet' | 'nightbefore' | 'examhall';

// Revision page modes

const cheatSheetData = [
  { title: 'OOP Four Pillars', items: ['Encapsulation — Bundle data + methods, hide internals', 'Abstraction — Show essential, hide complexity', 'Inheritance — Acquire properties from base class', 'Polymorphism — One interface, many behaviors'] },
  { title: 'Access Specifiers', items: ['private → Only within class', 'protected → Class + derived classes', 'public → Everywhere', 'Default in class = private'] },
  { title: 'Constructor Types', items: ['Default — No parameters', 'Parameterized — With parameters', 'Copy — Clone existing object', 'Dynamic — Allocates memory (new)', 'Overloading — Multiple constructors'] },
  { title: 'Inheritance Types', items: ['Single: A → B', 'Multiple: A + B → C', 'Multilevel: A → B → C', 'Hierarchical: A → B, C, D', 'Hybrid: Combination', 'Diamond Problem → Virtual Base Class'] },
  { title: 'Polymorphism', items: ['Compile-time: Function overloading, Operator overloading', 'Runtime: Virtual functions, Late binding', 'Cannot overload: :: . .* ?: sizeof typeid'] },
  { title: 'Virtual Functions', items: ['virtual keyword → Late binding', 'Pure virtual: virtual type func() = 0', 'Abstract class has ≥1 pure virtual function', 'Cannot instantiate abstract class', 'Base pointer → derived object → calls derived func'] },
  { title: 'Templates', items: ['Function: template<class T> T func(T a, T b)', 'Class: template<class T> class Name {}', 'Multiple: template<class T1, class T2>', 'Resolved at compile time', 'Enables generic programming'] },
  { title: 'Key Differences', items: ['Class vs Struct: Default access (private vs public)', 'Shallow vs Deep Copy: Pointer vs Data copying', 'Early vs Late Binding: Compile vs Runtime', 'Overloading vs Overriding: Same name diff params vs same signature in derived', 'Friend function: Not a member, accesses private data'] },
];

const nightBeforeTopics = [
  { title: '🔥 MUST STUDY — High Probability Questions', points: [
    'Explain all types of constructors with examples (10 marks)',
    'Explain inheritance types with diagrams (10 marks)',
    'Write program for operator overloading — Complex numbers (5 marks)',
    'Explain virtual functions and runtime polymorphism (10 marks)',
    'What is OOP? Explain features (5-10 marks)',
    'Write program using friend function (5 marks)',
    'Explain templates — function and class (10 marks)',
    'Write program demonstrating inheritance (5 marks)',
  ]},
  { title: '⚡ Quick Definitions to Memorize', points: [
    'OOP — Programming paradigm based on objects and classes',
    'Class — Blueprint/template for creating objects',
    'Object — Instance of a class with state, behavior, identity',
    'Encapsulation — Bundling data + methods, hiding internals',
    'Abstraction — Showing essential features, hiding details',
    'Inheritance — Acquiring properties from existing class',
    'Polymorphism — Same interface, different behavior',
    'Constructor — Special function, same name as class, auto-called',
    'Virtual Function — Late binding, runtime polymorphism',
    'Template — Generic programming, works with any type',
  ]},
  { title: '📝 Programs to Practice', points: [
    'Complex number addition (operator overloading)',
    'Student class with constructors (default, parameterized, copy)',
    'Inheritance — Person → Student',
    'Friend function adding two class objects',
    'Abstract class Shape → Circle, Rectangle',
    'Template class Stack or Array',
    'Matrix addition/multiplication using operator overloading',
  ]},
];

const examHallSheet = [
  'Constructors: Same name as class, no return type, auto-called. Types: Default, Parameterized, Copy, Dynamic, Overloaded.',
  'Inheritance: Single(A→B), Multiple(A+B→C), Multilevel(A→B→C), Hierarchical(A→B,C,D), Hybrid. Use virtual base for diamond.',
  'Polymorphism: Compile-time(overloading), Runtime(virtual). Cannot overload :: . .* ?: sizeof typeid.',
  'Virtual: "virtual" keyword, late binding. Pure virtual(=0) → abstract class. Cannot instantiate abstract class.',
  'Templates: template<class T>. Function template and class template. Resolved at compile time.',
  'Friend: Not member, accesses private. keyword "friend". NOT inherited, NOT transitive, NOT reciprocal.',
  'this: Pointer to current object. Used for ambiguity, method chaining. Not in static/friend.',
  'Inline: Compiler substitutes body. Good for small functions. Not for large/recursive.',
  'Access: private(class), protected(class+derived), public(everywhere). Default = private.',
  'Encapsulation ≠ Abstraction: Encapsulation hides DATA. Abstraction hides COMPLEXITY.',
];

export default function RevisionPage() {
  const [mode, setMode] = useState<RevisionMode>('select');
  const [cardIndex, setCardIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCards = selectedCategory === 'all'
    ? revisionCards
    : revisionCards.filter(c => c.moduleId === selectedCategory);

  if (mode === 'flashcards') {
    const card = filteredCards[cardIndex];
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <button onClick={() => { setMode('select'); setCardIndex(0); }} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 flex items-center gap-1 text-sm">
            <ChevronLeft size={16} /> Back
          </button>
          <span className="text-sm text-gray-500">{cardIndex + 1} / {filteredCards.length}</span>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button onClick={() => setSelectedCategory('all')}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedCategory === 'all' ? 'bg-primary-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            All
          </button>
          {modules.map(m => (
            <button key={m.id} onClick={() => { setSelectedCategory(m.id); setCardIndex(0); }}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedCategory === m.id ? 'bg-primary-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
              {m.icon} {m.title}
            </button>
          ))}
        </div>

        {card ? (
          <FlashCard front={card.front} back={card.back} title={card.category} />
        ) : (
          <div className="text-center py-8 text-gray-500">No cards for this category.</div>
        )}

        <div className="flex items-center justify-center gap-4">
          <button onClick={() => setCardIndex(Math.max(0, cardIndex - 1))} disabled={cardIndex === 0}
            className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => setCardIndex(Math.min(filteredCards.length - 1, cardIndex + 1))} disabled={cardIndex >= filteredCards.length - 1}
            className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'cheatsheet') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        <button onClick={() => setMode('select')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 flex items-center gap-1 text-sm">
          <ChevronLeft size={16} /> Back
        </button>
        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <FileText size={24} className="text-green-500" /> Cheat Sheet
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cheatSheetData.map((section, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
              <h3 className="font-bold text-gray-800 dark:text-white text-sm mb-3 flex items-center gap-2">
                <Sparkles size={14} className="text-primary-500" /> {section.title}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item, j) => (
                  <li key={j} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2">
                    <span className="text-primary-500 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'nightbefore') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <button onClick={() => setMode('select')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 flex items-center gap-1 text-sm">
          <ChevronLeft size={16} /> Back
        </button>
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 text-white">
          <div className="flex items-center gap-2 text-purple-200 text-sm mb-2"><Brain size={18} /> Night Before Exam</div>
          <h2 className="text-2xl font-extrabold">What to Study Tonight</h2>
          <p className="text-purple-100 mt-2 text-sm">Focus on these high-yield topics to maximize your score. Don't try to learn everything — master the most important parts.</p>
        </div>
        {nightBeforeTopics.map((section, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
              <h3 className="font-bold text-gray-800 dark:text-gray-200">{section.title}</h3>
            </div>
            <div className="p-5 space-y-2">
              {section.points.map((point, j) => (
                <motion.div key={j} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: j * 0.03 }}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <ChevronRight size={14} className="text-primary-500 shrink-0 mt-1" />
                  <p className="text-sm text-gray-700 dark:text-gray-300">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (mode === 'examhall') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">
        <button onClick={() => setMode('select')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 flex items-center gap-1 text-sm">
          <ChevronLeft size={16} /> Back
        </button>
        <div className="p-5 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 text-white">
          <div className="flex items-center gap-2 text-red-100 text-sm mb-2"><Zap size={18} /> Exam Hall Quick Sheet</div>
          <h2 className="text-xl font-extrabold">5-Minute Pre-Exam Review</h2>
          <p className="text-red-100 mt-1 text-sm">Glance through these right before entering the exam hall.</p>
        </div>
        <div className="space-y-3">
          {examHallSheet.map((point, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
              <p className="text-sm text-gray-700 dark:text-gray-300">{point}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // Select Mode
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
          <RotateCcw size={28} className="text-primary-500" /> Revision Center
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Choose a revision mode based on your available time</p>
      </div>

      {/* Time-based options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { time: '5 min', label: 'Exam Hall Sheet', desc: 'Ultra-quick review before exam', mode: 'examhall' as const, color: 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800' },
          { time: '15 min', label: 'Cheat Sheet', desc: 'All formulas & key concepts', mode: 'cheatsheet' as const, color: 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' },
          { time: '30 min', label: 'Flash Cards', desc: 'Interactive Q&A cards', mode: 'flashcards' as const, color: 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800' },
          { time: '1 night', label: 'Night Before Exam', desc: 'High-yield topics only', mode: 'nightbefore' as const, color: 'bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800' },
        ].map((opt, i) => (
          <motion.button key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            onClick={() => setMode(opt.mode)}
            className={`p-5 rounded-xl border-2 text-left transition-all hover:shadow-lg ${opt.color}`}>
            <div className="flex items-center gap-2 mb-2">
              <Clock size={14} className="text-gray-500" />
              <span className="text-xs font-semibold text-gray-500">{opt.time}</span>
            </div>
            <h3 className="font-bold text-gray-800 dark:text-white">{opt.label}</h3>
            <p className="text-xs text-gray-500 mt-1">{opt.desc}</p>
          </motion.button>
        ))}
      </div>

      {/* Quick Revision by Module */}
      <div>
        <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <BookOpen size={18} className="text-primary-500" /> Quick Recall by Module
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {modules.map(m => (
            <button key={m.id} onClick={() => { setSelectedCategory(m.id); setMode('flashcards'); }}
              className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-primary-300 dark:hover:border-primary-700 transition-all text-left">
              <span className="text-2xl">{m.icon}</span>
              <div>
                <div className="font-semibold text-sm text-gray-800 dark:text-white">{m.title}</div>
                <div className="text-xs text-gray-500">{m.keyPoints.length} key points</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
