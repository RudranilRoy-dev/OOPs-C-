export interface ModuleData {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  sections: SectionData[];
  keyPoints: string[];
  vivaQuestions: VivaQ[];
  mcqs: MCQData[];
  pyqs: PYQRef[];
}

export interface SectionData {
  title: string;
  blocks: ContentBlock[];
}

export type ContentBlock =
  | { type: 'text'; content: string }
  | { type: 'heading'; content: string }
  | { type: 'code'; title: string; code: string; output: string }
  | { type: 'list'; items: string[]; variant?: 'default' | 'key-points' | 'numbered' }
  | { type: 'table'; headers: string[]; rows: string[][]; title?: string }
  | { type: 'note'; content: string; variant: 'info' | 'warning' | 'tip' | 'exam' }
  | { type: 'comparison'; title: string; headers: string[]; rows: string[][] }
  | { type: 'diagram'; description: string; diagramType: string };

export interface VivaQ { q: string; a: string; }
export interface MCQData { question: string; options: string[]; correct: number; explanation: string; }
export interface PYQRef { year: string; q: string; marks: number; }

export interface ProgramData {
  id: string;
  title: string;
  category: 'beginner' | 'array' | 'oop';
  algorithm: string;
  code: string;
  output: string;
  dryRun: string;
  viva: VivaQ[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'true-false' | 'fill-blank';
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  moduleId: string;
}

export interface PYQAnalysis {
  topic: string;
  count: number;
  years: string[];
  importance: 'high' | 'medium' | 'low';
}

export interface RevisionCard {
  id: string;
  title: string;
  front: string;
  back: string;
  category: string;
  moduleId: string;
}

export interface PYQFull {
  id: string;
  year: string;
  question: string;
  marks: number;
  type: 'theory' | 'program';
  conceptRequired: string;
  answer: string;
  code?: string;
  output?: string;
  commonMistakes: string[];
  similarQuestions: string[];
  markingScheme: string[];
}
