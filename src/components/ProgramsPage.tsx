import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Play, Eye, MessageCircle, FileText, Filter } from 'lucide-react';
import { programs } from '../data/programs';
import type { ProgramData } from '../data/types';
import { CodeBlock, Accordion, Badge, VivaCard } from './UI';

type Category = 'all' | 'beginner' | 'array' | 'oop';

export default function ProgramsPage() {
  const [category, setCategory] = useState<Category>('all');
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);

  const filtered = category === 'all' ? programs : programs.filter(p => p.category === category);
  const selected = programs.find(p => p.id === selectedProgram);

  const categoryInfo: Record<string, { label: string; color: string; count: number }> = {
    beginner: { label: 'Beginner', color: 'from-green-500 to-emerald-500', count: programs.filter(p => p.category === 'beginner').length },
    array: { label: 'Array', color: 'from-blue-500 to-cyan-500', count: programs.filter(p => p.category === 'array').length },
    oop: { label: 'OOP', color: 'from-purple-500 to-pink-500', count: programs.filter(p => p.category === 'oop').length },
  };

  if (selected) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <button onClick={() => setSelectedProgram(null)} className="text-sm text-gray-500 hover:text-primary-500 flex items-center gap-1 transition-colors">
          ← Back to Programs
        </button>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={selected.difficulty === 'easy' ? 'success' : selected.difficulty === 'medium' ? 'warning' : 'danger'}>
              {selected.difficulty}
            </Badge>
            <Badge variant="primary">{selected.category.toUpperCase()}</Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
            <Code2 size={28} className="text-primary-500" />
            {selected.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Algorithm */}
          <Accordion title="📋 Algorithm" defaultOpen={true}>
            <pre className="text-xs text-gray-700 dark:text-gray-300 whitespace-pre-line font-mono leading-relaxed">{selected.algorithm}</pre>
          </Accordion>

          {/* Dry Run */}
          <Accordion title="🔍 Dry Run" defaultOpen={false}>
            <pre className="text-xs text-gray-700 dark:text-gray-300 whitespace-pre-line font-mono leading-relaxed">{selected.dryRun}</pre>
          </Accordion>
        </div>

        {/* Code */}
        <CodeBlock title={`${selected.title}.cpp`} code={selected.code} output={selected.output} />

        {/* Viva Questions */}
        {selected.viva.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <MessageCircle size={18} className="text-primary-500" /> Viva Questions
            </h3>
            {selected.viva.map((v, i) => (
              <VivaCard key={i} q={v.q} a={v.a} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
          <Code2 size={28} className="text-primary-500" /> Programming Section
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Complete C++ programs with algorithm, code, output & viva questions</p>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <div className="flex items-center gap-1 mr-2">
          <Filter size={14} className="text-gray-400" />
          <span className="text-xs text-gray-500">Filter:</span>
        </div>
        {[
          { id: 'all' as const, label: 'All Programs', count: programs.length },
          ...Object.entries(categoryInfo).map(([id, info]) => ({ id: id as Category, label: info.label, count: info.count })),
        ].map(cat => (
          <button key={cat.id} onClick={() => setCategory(cat.id)}
            className={`shrink-0 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              category === cat.id
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}>
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* Program Categories */}
      {category === 'all' ? (
        <div className="space-y-8">
          {Object.entries(categoryInfo).map(([catId, catInfo]) => {
            const catPrograms = programs.filter(p => p.category === catId);
            return (
              <div key={catId}>
                <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${catInfo.color}`} />
                  {catInfo.label} Programs
                  <Badge variant="default">{catPrograms.length}</Badge>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {catPrograms.map(prog => (
                    <ProgramCard key={prog.id} program={prog} onClick={() => setSelectedProgram(prog.id)} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map(prog => (
            <ProgramCard key={prog.id} program={prog} onClick={() => setSelectedProgram(prog.id)} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProgramCard({ program, onClick }: { program: ProgramData; onClick: () => void }) {
  const diffColor = { easy: 'text-green-500 bg-green-50 dark:bg-green-950/30', medium: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30', hard: 'text-red-500 bg-red-50 dark:bg-red-950/30' };
  const catIcons: Record<string, string> = { beginner: '🟢', array: '🔵', oop: '🟣' };

  return (
    <motion.button onClick={onClick} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
      className="text-left p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-700 transition-all group">
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{catIcons[program.category] || '📄'}</span>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${diffColor[program.difficulty]}`}>
          {program.difficulty.toUpperCase()}
        </span>
      </div>
      <h3 className="font-bold text-sm text-gray-800 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
        {program.title}
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{program.algorithm.split('\n').slice(0, 2).join(' ')}</p>
      <div className="flex items-center gap-3 mt-3 text-[10px] text-gray-400">
        <span className="flex items-center gap-1"><Play size={10} /> Code</span>
        <span className="flex items-center gap-1"><Eye size={10} /> Dry Run</span>
        <span className="flex items-center gap-1"><FileText size={10} /> {program.viva.length} Viva</span>
      </div>
    </motion.button>
  );
}
