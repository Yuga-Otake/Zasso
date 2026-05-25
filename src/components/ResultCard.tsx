import type { QuizResult } from '../types/weed';
import './ResultCard.css';

interface ResultCardProps {
  result: QuizResult;
  onNext: () => void;
  isLast: boolean;
}

export function ResultCard({ result, onNext, isLast }: ResultCardProps) {
  const { question, isCorrect } = result;
  const { weed } = question;

  return (
    <div className="result-card">
      <div className={`result-banner ${isCorrect ? 'correct' : 'wrong'}`}>
        <span className="result-icon">{isCorrect ? '🎉' : '💦'}</span>
        <span className="result-text">{isCorrect ? '正解！' : '残念...'}</span>
      </div>

      <div className="weed-info">
        <div className="weed-name-section">
          <h2 className="weed-name">{weed.name}</h2>
          <p className="scientific-name">{weed.scientificName}</p>
          <div className="weed-meta">
            <span className="meta-item">📅 {weed.season}</span>
            <span className="meta-item">📍 {weed.habitat}</span>
          </div>
        </div>

        <div className="description-section">
          <h3 className="section-title">📖 説明</h3>
          <p className="description">{weed.description}</p>
        </div>

        <div className="funfact-section">
          <h3 className="section-title">💡 豆知識</h3>
          <p className="funfact">{weed.funFact}</p>
        </div>
      </div>

      <button className="next-btn" onClick={onNext}>
        {isLast ? '結果を見る 🏆' : '次の問題へ →'}
      </button>
    </div>
  );
}
