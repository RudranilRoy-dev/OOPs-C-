import { motion } from 'framer-motion';
import { PenTool, BookOpen, Code2, AlertTriangle, CheckCircle2, XCircle, Clock, Award, Lightbulb, FileText, Target } from 'lucide-react';

const answerTips = [
  {
    category: 'Definition Questions (2 marks)',
    icon: BookOpen,
    tips: [
      'Start with a clear, concise definition in 1-2 lines',
      'Add one key feature or characteristic',
      'End with a small example if time permits',
    ],
    poorExample: '"Constructor is a function in class."',
    goodExample: '"A constructor is a special member function that has the same name as the class, has no return type, and is automatically invoked when an object is created. Example: ClassName() { // initialization }"',
  },
  {
    category: 'Theory Questions (5 marks)',
    icon: FileText,
    tips: [
      'Start with definition (1 mark)',
      'Explain with 3-4 key points (2-3 marks)',
      'Include a comparison table or diagram if applicable (1 mark)',
      'End with a small code example or real-life analogy',
    ],
    poorExample: '"Inheritance is when one class gets properties from another. There are types like single, multiple, etc."',
    goodExample: '"Inheritance is the mechanism by which a new class (derived class) acquires properties and behaviors from an existing class (base class).\n\nTypes:\n1. Single — One base → One derived\n2. Multiple — Multiple bases → One derived\n3. Multilevel — Chain A→B→C\n4. Hierarchical — One base → Multiple derived\n5. Hybrid — Combination\n\n[Include diagram]\n\nAdvantages: Code reusability, reduces redundancy, supports polymorphism."',
  },
  {
    category: 'Programming Questions (5-10 marks)',
    icon: Code2,
    tips: [
      'Always include #include <iostream> and using namespace std;',
      'Write class definition with clear private/public sections',
      'Add meaningful comments (at least 2-3)',
      'Include a main() function that demonstrates the class',
      'Write the expected output at the end',
      'If asked for algorithm, write it before code',
      'Use proper indentation (very important for readability)',
    ],
    poorExample: 'Missing #include, no comments, messy code, no output shown',
    goodExample: '#include <iostream>\nusing namespace std;\n\nclass Complex {\n  private:\n    float real, imag;  // Data members\n  public:\n    Complex(float r = 0, float i = 0) : real(r), imag(i) {}\n    \n    // Overloading + operator\n    Complex operator+(Complex c) {\n      return Complex(real + c.real, imag + c.imag);\n    }\n};\n\nOutput:\n3 + 4i\n1 + 2i\n4 + 6i',
  },
  {
    category: 'Diagram Questions',
    icon: Target,
    tips: [
      'Use pencil for diagrams',
      'Label all components clearly',
      'Draw arrows showing relationships (inheritance arrows point upward)',
      'Use boxes for classes, ovals for objects',
      'Show access specifiers with + (public), - (private), # (protected)',
      'Keep diagrams neat and well-spaced',
    ],
    poorExample: 'Messy, unlabeled diagram with no clear structure',
    goodExample: 'Clean diagram with:\n- Clearly labeled boxes for each class\n- Arrows showing inheritance direction\n- Data members and methods listed in each box\n- Access specifiers marked',
  },
];

const timeManagement = [
  { section: 'Section A (2-mark questions)', time: '20 min', tips: 'Write concise answers. Definition + 1 example. Don\'t over-explain.' },
  { section: 'Section B (5-mark questions)', time: '40 min', tips: 'Definition + 3-4 points + diagram/example. One page per answer.' },
  { section: 'Section C (10-mark questions)', time: '60 min', tips: 'Detailed explanation + code + output. Two pages per answer. Write programs first.' },
];

const commonMistakes = [
  'Forgetting semicolon after class definition: class A { ... }; ← this semicolon!',
  'Not writing #include <iostream> and using namespace std;',
  'Confusing "virtual" keyword placement — it goes in base class only',
  'Writing constructor with return type (constructors have NO return type)',
  'Not handling edge cases in programs (division by zero, empty array)',
  'Missing access specifiers (everything becomes private by default)',
  'Forgetting to initialize data members in constructors',
  'Not writing the output — always show expected output for programs',
  'Copying code without understanding — viva will catch you!',
  'Not attempting all questions — write something for everything!',
];

export default function ExamWritingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
          <PenTool size={28} className="text-primary-500" /> Exam Writing Guide
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">How to write answers that score maximum marks in university exams</p>
      </div>

      {/* Time Management */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-primary-50 to-white dark:from-primary-950/20 dark:to-gray-900">
          <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <Clock size={18} className="text-primary-500" /> Time Management Strategy
          </h2>
        </div>
        <div className="p-5 space-y-4">
          {timeManagement.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
              <div className="w-16 shrink-0 text-center">
                <div className="text-lg font-bold text-primary-500">{t.time}</div>
                <div className="text-[10px] text-gray-400">minutes</div>
              </div>
              <div>
                <h4 className="font-semibold text-sm text-gray-800 dark:text-white">{t.section}</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{t.tips}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Answer Writing Tips by Type */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <Award size={18} className="text-primary-500" /> How to Write Each Answer Type
        </h2>
        {answerTips.map((section, i) => {
          const Icon = section.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
                <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  <Icon size={18} className="text-primary-500" /> {section.category}
                </h3>
              </div>
              <div className="p-5 space-y-4">
                <div className="space-y-2">
                  {section.tips.map((tip, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-700 dark:text-gray-300">{tip}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800">
                    <div className="flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400 mb-2">
                      <XCircle size={14} /> POOR Answer
                    </div>
                    <p className="text-xs text-red-700 dark:text-red-300 whitespace-pre-line">{section.poorExample}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-1 text-xs font-bold text-green-600 dark:text-green-400 mb-2">
                      <CheckCircle2 size={14} /> FULL-MARK Answer
                    </div>
                    <p className="text-xs text-green-700 dark:text-green-300 whitespace-pre-line">{section.goodExample}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Common Mistakes */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 bg-gradient-to-r from-amber-50 to-white dark:from-amber-950/20 dark:to-gray-900">
          <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <AlertTriangle size={18} className="text-amber-500" /> Top 10 Mistakes to Avoid
          </h2>
        </div>
        <div className="p-5 space-y-2">
          {commonMistakes.map((mistake, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-amber-50/50 dark:hover:bg-amber-950/10">
              <span className="w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
              <p className="text-sm text-gray-700 dark:text-gray-300">{mistake}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pro Tips */}
      <div className="p-5 rounded-xl bg-gradient-to-br from-primary-50 to-accent-500/5 dark:from-primary-950/30 dark:to-accent-500/5 border border-primary-200 dark:border-primary-800">
        <h2 className="font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
          <Lightbulb size={18} className="text-primary-500" /> Pro Tips for Maximum Marks
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            'Always attempt ALL questions — partial answers get marks',
            'Write neatly — examiner gives marks, not hunts for them',
            'Use headings, bullet points, and underline key terms',
            'Draw diagrams with pencil (cleaner than pen)',
            'For programs: Algorithm → Code → Output → Viva prep',
            'Start with questions you know best for confidence',
            'Keep last 10 minutes for revision and corrections',
            'If stuck on code, write the logic/algorithm for partial marks',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-primary-500">✦</span>
              <p className="text-sm text-gray-700 dark:text-gray-300">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
