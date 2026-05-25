import type { QuizResult } from '../types/weed';
import './FinalScore.css';

interface FinalScoreProps {
  results: QuizResult[];
  onRestart: () => void;
}

export function FinalScore({ results, onRestart }: FinalScoreProps) {
  const correct = results.filter((r) => r.isCorrect).length;
  const total = results.length;
  const percentage = Math.round((correct / total) * 100);

  const getRank = () => {
    if (percentage === 100) return { title: '🏆 雑草博士！', message: '完璧です！あなたはもう雑草マスターです！', color: 'gold' };
    if (percentage >= 80) return { title: '🥇 雑草名人', message: '素晴らしい！雑草への造詣が深いですね。', color: 'silver' };
    if (percentage >= 60) return { title: '🌿 雑草好き', message: 'なかなかの実力！もう少しで雑草博士です。', color: 'green' };
    if (percentage >= 40) return { title: '🌱 雑草見習い', message: '覚えてきた！もっと雑草と仲良くなりましょう。', color: 'lightgreen' };
    return { title: '🌾 雑草ビギナー', message: '雑草の世界へようこそ！これからが楽しみです。', color: 'gray' };
  };

  const rank = getRank();

  const wrongResults = results.filter((r) => !r.isCorrect);

  return (
    <div className="final-score">
      <div className={`score-header rank-${rank.color}`}>
        <div className="rank-title">{rank.title}</div>
        <div className="score-display">
          <span className="score-number">{correct}</span>
          <span className="score-divider"> / </span>
          <span className="score-total">{total}</span>
          <span className="score-unit">問正解</span>
        </div>
        <div className="percentage">{percentage}%</div>
        <p className="rank-message">{rank.message}</p>
      </div>

      {wrongResults.length > 0 && (
        <div className="wrong-answers">
          <h3 className="review-title">📝 まちがえた問題</h3>
          <div className="wrong-list">
            {wrongResults.map((r, i) => (
              <div key={i} className="wrong-item">
                <span className="wrong-correct-answer">{r.question.weed.name}</span>
                <span className="wrong-arrow">←</span>
                <span className="wrong-selected">{r.question.choices[r.selectedIndex]}</span>と答えた
              </div>
            ))}
          </div>
        </div>
      )}

      <button className="restart-btn" onClick={onRestart}>
        もう一度チャレンジ 🔄
      </button>
    </div>
  );
}
