import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ChevronDown, ChevronRight, Sparkles, AlertCircle, Info, BookOpen, Lightbulb } from 'lucide-react';

// ─── CODE BLOCK ───
export function CodeBlock({ code, output, title }: { code: string; output?: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
      {title && (
        <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{title}</span>
          <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-gray-500 hover:text-primary-500 transition-colors px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      )}
      <pre className="p-4 bg-gray-950 text-gray-100 overflow-x-auto text-sm leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
      {output && (
        <div className="border-t border-gray-700">
          <div className="px-4 py-2 bg-green-900/30 text-green-300 text-xs font-semibold tracking-wider uppercase">Output</div>
          <pre className="px-4 py-3 bg-green-950/50 text-green-200 text-sm overflow-x-auto font-mono">{output}</pre>
        </div>
      )}
    </div>
  );
}

// ─── NOTE BLOCK ───
export function NoteBlock({ content, variant = 'info' }: { content: string; variant: 'info' | 'warning' | 'tip' | 'exam' }) {
  const styles = {
    info: { bg: 'bg-blue-50 dark:bg-blue-950/40', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-800 dark:text-blue-200', icon: Info, iconColor: 'text-blue-500' },
    warning: { bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-200 dark:border-amber-800', text: 'text-amber-800 dark:text-amber-200', icon: AlertCircle, iconColor: 'text-amber-500' },
    tip: { bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-200 dark:border-emerald-800', text: 'text-emerald-800 dark:text-emerald-200', icon: Lightbulb, iconColor: 'text-emerald-500' },
    exam: { bg: 'bg-purple-50 dark:bg-purple-950/40', border: 'border-purple-200 dark:border-purple-800', text: 'text-purple-800 dark:text-purple-200', icon: Sparkles, iconColor: 'text-purple-500' },
  };
  const s = styles[variant];
  const Icon = s.icon;
  const label = variant === 'exam' ? 'Exam Tip' : variant.charAt(0).toUpperCase() + variant.slice(1);

  return (
    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={`flex gap-3 p-4 rounded-xl border ${s.bg} ${s.border} my-4`}>
      <Icon size={20} className={`${s.iconColor} shrink-0 mt-0.5`} />
      <div>
        <span className={`text-xs font-bold uppercase tracking-wider ${s.iconColor}`}>{label}</span>
        <p className={`text-sm mt-1 ${s.text}`}>{content}</p>
      </div>
    </motion.div>
  );
}

// ─── COMPARISON TABLE ───
export function ComparisonTable({ title, headers, rows }: { title?: string; headers: string[]; rows: string[][] }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
      {title && <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 font-semibold text-gray-700 dark:text-gray-300 text-sm">{title}</div>}
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-primary-50 dark:bg-primary-950/40">
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3 text-left font-semibold text-primary-700 dark:text-primary-300 border-b border-gray-200 dark:border-gray-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={`${i % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800/50'} hover:bg-primary-50/50 dark:hover:bg-primary-950/20 transition-colors`}>
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-800">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── ACCORDION ───
export function Accordion({ title, children, defaultOpen = false, icon }: { title: string; children: React.ReactNode; defaultOpen?: boolean; icon?: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden my-3">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors text-left">
        <div className="flex items-center gap-3 font-semibold text-gray-800 dark:text-gray-200">
          {icon}{title}
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={20} className="text-gray-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── SECTION RENDERER ───
export function SectionRenderer({ blocks }: { blocks: any[] }) {
  return (
    <div>
      {blocks.map((block: any, i: number) => {
        switch (block.type) {
          case 'text':
            return <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed my-3">{block.content}</p>;
          case 'heading':
            return <h4 key={i} className="text-lg font-bold text-gray-800 dark:text-gray-200 mt-6 mb-3 flex items-center gap-2"><ChevronRight size={18} className="text-primary-500" />{block.content}</h4>;
          case 'code':
            return <CodeBlock key={i} title={block.title} code={block.code} output={block.output} />;
          case 'list': {
            const ListTag = block.variant === 'numbered' ? 'ol' : 'ul';
            const listClass = block.variant === 'key-points' ? 'space-y-2' : 'space-y-1.5';
            return (
              <ListTag key={i} className={`my-3 ${listClass} ${block.variant === 'numbered' ? 'list-decimal' : 'list-disc'} pl-6`}>
                {block.items.map((item: string, j: number) => (
                  <li key={j} className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                    {block.variant === 'key-points' && <span className="text-primary-500 font-bold mr-1">✦</span>}
                    {item}
                  </li>
                ))}
              </ListTag>
            );
          }
          case 'table':
            return <ComparisonTable key={i} title={block.title} headers={block.headers} rows={block.rows} />;
          case 'comparison':
            return <ComparisonTable key={i} title={block.title} headers={block.headers} rows={block.rows} />;
          case 'note':
            return <NoteBlock key={i} content={block.content} variant={block.variant} />;
          case 'diagram':
            return (
              <div key={i} className="my-4 p-5 bg-gradient-to-br from-primary-50 to-accent-500/5 dark:from-primary-950/30 dark:to-accent-500/5 rounded-xl border border-primary-200 dark:border-primary-800">
                <div className="text-xs font-bold uppercase tracking-wider text-primary-500 mb-2 flex items-center gap-1"><BookOpen size={14}/> Visual Diagram</div>
                <p className="text-sm text-gray-700 dark:text-gray-300">{block.description}</p>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

// ─── FLASH CARD ───
export function FlashCard({ front, back, title }: { front: string; back: string; title?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={() => setFlipped(!flipped)}
      className="cursor-pointer perspective-1000"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full min-h-[180px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className={`absolute inset-0 rounded-xl p-5 flex flex-col justify-center items-center text-center backface-hidden ${flipped ? 'hidden' : ''}`} style={{ backfaceVisibility: 'hidden' }}>
          <div className="bg-gradient-to-br from-primary-500 to-accent-500 text-white rounded-xl p-6 w-full min-h-[180px] flex flex-col justify-center items-center shadow-lg">
            {title && <span className="text-xs opacity-80 mb-2">{title}</span>}
            <p className="text-lg font-semibold">{front}</p>
            <span className="text-xs mt-3 opacity-60">Click to reveal answer</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 border-2 border-primary-200 dark:border-primary-700 rounded-xl p-6 w-full min-h-[180px] flex flex-col justify-center items-center text-center shadow-lg">
          {title && <span className="text-xs text-primary-500 font-semibold mb-2">{title}</span>}
          <p className="text-gray-800 dark:text-gray-200">{back}</p>
          <span className="text-xs mt-3 text-gray-400">Click to see question</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── PROGRESS BAR ───
export function ProgressBar({ value, max, label }: { value: number; max: number; label?: string }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div>
      {label && <div className="flex justify-between text-xs mb-1"><span className="text-gray-600 dark:text-gray-400">{label}</span><span className="font-semibold text-primary-500">{pct}%</span></div>}
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: 'easeOut' }} className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" />
      </div>
    </div>
  );
}

// ─── BADGE ───
export function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'success' | 'warning' | 'danger' | 'primary' }) {
  const colors = {
    default: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    success: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
    warning: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
    danger: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300',
    primary: 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300',
  };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[variant]}`}>{children}</span>;
}

// ─── MCQ QUIZ CARD ───
export function MCQCard({ mcq, onAnswer }: { mcq: any; onAnswer: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    onAnswer(idx === mcq.correct);
  };

  return (
    <div className="p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
      <p className="font-medium text-gray-800 dark:text-gray-200 mb-4">{mcq.question}</p>
      <div className="space-y-2">
        {mcq.options.map((opt: string, i: number) => {
          let cls = 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600';
          if (answered) {
            if (i === mcq.correct) cls = 'border-green-500 bg-green-50 dark:bg-green-900/30';
            else if (i === selected) cls = 'border-red-500 bg-red-50 dark:bg-red-900/30';
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} disabled={answered}
              className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all text-sm ${cls} ${answered ? 'cursor-default' : 'cursor-pointer'}`}>
              <span className="font-medium text-gray-500 dark:text-gray-400 mr-2">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-sm text-blue-800 dark:text-blue-200">
          {mcq.explanation}
        </motion.div>
      )}
    </div>
  );
}

// ─── VIVA Q&A ───
export function VivaCard({ q, a }: { q: string; a: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
      <button onClick={() => setShow(!show)} className="w-full flex items-start justify-between text-left gap-3">
        <span className="font-medium text-gray-800 dark:text-gray-200 text-sm">Q: {q}</span>
        <ChevronDown size={16} className={`text-gray-400 shrink-0 mt-1 transition-transform ${show ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {show && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── SCROLL TO TOP ───
export function useScrollToTop() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo(0, 0);
  }, []);
  return ref;
}
