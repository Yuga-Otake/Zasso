import { useState } from 'react';
import type { QuizQuestion } from '../types/weed';
import './QuizCard.css';

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (selectedIndex: number) => void;
}

export function QuizCard({ question, questionNumber, totalQuestions, onAnswer }: QuizCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [imageError, setImageError] = useState(false);

  const handleSelect = (index: number) => {
    if (selectedIndex !== null) return;
    setSelectedIndex(index);
    setTimeout(() => {
      onAnswer(index);
    }, 800);
  };

  const getButtonClass = (index: number) => {
    if (selectedIndex === null) return 'choice-btn';
    if (index === question.correctIndex) return 'choice-btn correct';
    if (index === selectedIndex && selectedIndex !== question.correctIndex) return 'choice-btn wrong';
    return 'choice-btn dimmed';
  };

  const difficultyLabel = {
    easy: '🌱 かんたん',
    normal: '🌿 ふつう',
    hard: '🌾 むずかしい',
  }[question.weed.difficulty];

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <span className="question-counter">
          {questionNumber} / {totalQuestions}
        </span>
        <span className={`difficulty-badge ${question.weed.difficulty}`}>{difficultyLabel}</span>
      </div>

      <div className="quiz-image-container">
        {imageError ? (
          <div className="image-fallback">
            <span className="fallback-icon">🌿</span>
            <p>画像を読み込み中...</p>
          </div>
        ) : (
          <img
            src={question.weed.imageUrl}
            alt="この雑草の名前は？"
            className="quiz-image"
            onError={() => setImageError(true)}
          />
        )}
        <div className="image-overlay">
          <p>この雑草の名前は？</p>
        </div>
      </div>

      <div className="choices-grid">
        {question.choices.map((choice, index) => (
          <button
            key={index}
            className={getButtonClass(index)}
            onClick={() => handleSelect(index)}
            disabled={selectedIndex !== null}
          >
            <span className="choice-label">{String.fromCharCode(65 + index)}</span>
            <span className="choice-text">{choice}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
