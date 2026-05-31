import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import ModuleView from './components/ModuleView';
import QuizPage from './components/QuizPage';
import RevisionPage from './components/RevisionPage';
import PYQPage from './components/PYQPage';
import ProgramsPage from './components/ProgramsPage';
import ExamWritingPage from './components/ExamWritingPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [completedTopics, setCompletedTopics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('completedTopics');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('completedTopics', JSON.stringify(completedTopics));
  }, [completedTopics]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleComplete = (topicId: string) => {
    setCompletedTopics(prev =>
      prev.includes(topicId)
        ? prev.filter(t => t !== topicId)
        : [...prev, topicId]
    );
  };

  const toggleDark = () => setDarkMode(prev => !prev);

  const renderPage = () => {
    if (currentPage === 'home') {
      return <HomePage onNavigate={handleNavigate} completedTopics={completedTopics} />;
    }

    if (currentPage.startsWith('module-')) {
      const num = parseInt(currentPage.split('-')[1]);
      return <ModuleView moduleNumber={num} onComplete={handleComplete} isCompleted={completedTopics.includes(currentPage)} />;
    }

    switch (currentPage) {
      case 'programs': return <ProgramsPage />;
      case 'pyq': return <PYQPage />;
      case 'quiz': return <QuizPage onNavigate={handleNavigate} />;
      case 'revision': return <RevisionPage />;
      case 'exam-tips': return <ExamWritingPage />;
      default: return <HomePage onNavigate={handleNavigate} completedTopics={completedTopics} />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={handleNavigate}
      darkMode={darkMode}
      onToggleDark={toggleDark}
      completedTopics={completedTopics}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;
