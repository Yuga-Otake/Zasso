import { useState, useMemo } from 'react';
import { weeds as builtinWeeds, generateChoices, shuffleWeeds } from './data/weeds';
import { useCustomWeeds } from './hooks/useCustomWeeds';
import type { QuizQuestion, QuizResult } from './types/weed';
import { StartScreen } from './components/StartScreen';
import { QuizCard } from './components/QuizCard';
import { ResultCard } from './components/ResultCard';
import { FinalScore } from './components/FinalScore';
import { AdminPage } from './pages/AdminPage';
import './App.css';

type GamePhase = 'start' | 'quiz' | 'result' | 'final';

function App() {
  const [isAdmin, setIsAdmin] = useState(location.hash === '#/admin');
  const [phase, setPhase] = useState<GamePhase>('start');
  const customWeeds = useCustomWeeds();
  const weeds = useMemo(() => [...builtinWeeds, ...customWeeds], [customWeeds]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [latestResult, setLatestResult] = useState<QuizResult | null>(null);

  const handleStart = (count: number) => {
    const shuffled = shuffleWeeds(weeds).slice(0, count);
    const qs: QuizQuestion[] = shuffled.map((weed) => {
      const { choices, correctIndex } = generateChoices(weed, weeds);
      return { weed, choices, correctIndex };
    });
    setQuestions(qs);
    setCurrentIndex(0);
    setResults([]);
    setLatestResult(null);
    setPhase('quiz');
  };

  const handleAnswer = (selectedIndex: number) => {
    const question = questions[currentIndex];
    const isCorrect = selectedIndex === question.correctIndex;
    const result: QuizResult = { question, selectedIndex, isCorrect };
    setLatestResult(result);
    setResults((prev) => [...prev, result]);
    setPhase('result');
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setPhase('final');
    } else {
      setCurrentIndex((i) => i + 1);
      setPhase('quiz');
    }
  };

  const handleRestart = () => {
    setPhase('start');
    setCurrentIndex(0);
    setResults([]);
    setLatestResult(null);
  };

  const correctCount = useMemo(() => results.filter((r) => r.isCorrect).length, [results]);

  if (isAdmin) {
    return (
      <div className="app-container">
        <main className="app-main">
          <AdminPage onBack={() => { location.hash = ''; setIsAdmin(false); }} />
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-inner">
          <span className="header-icon">🌿</span>
          <span className="header-title">雑草博士</span>
          {phase !== 'start' && phase !== 'final' && (
            <span className="header-score">
              ✅ {correctCount} / {results.length}
            </span>
          )}
          <button
            className="admin-link"
            onClick={() => { location.hash = '#/admin'; setIsAdmin(true); }}
            title="写真管理"
          >
            📷
          </button>
        </div>
      </header>

      <main className="app-main">
        {phase === 'start' && (
          <StartScreen totalWeeds={weeds.length} onStart={handleStart} />
        )}

        {phase === 'quiz' && questions[currentIndex] && (
          <QuizCard
            question={questions[currentIndex]}
            questionNumber={currentIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}

        {phase === 'result' && latestResult && (
          <ResultCard
            result={latestResult}
            onNext={handleNext}
            isLast={currentIndex + 1 >= questions.length}
          />
        )}

        {phase === 'final' && (
          <FinalScore results={results} onRestart={handleRestart} />
        )}
      </main>

      <footer className="app-footer">
        <p>📸 写真を追加するには右上の 📷 から</p>
      </footer>
    </div>
  );
}

export default App;
