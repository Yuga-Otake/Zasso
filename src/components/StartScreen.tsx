import './StartScreen.css';

interface StartScreenProps {
  totalWeeds: number;
  onStart: (count: number) => void;
}

export function StartScreen({ totalWeeds, onStart }: StartScreenProps) {
  return (
    <div className="start-screen">
      <div className="start-hero">
        <div className="grass-emoji">🌿</div>
        <h1 className="app-title">雑草博士</h1>
        <p className="app-subtitle">になれるかな？</p>
      </div>

      <div className="start-description">
        <p>写真を見て、雑草の名前を当てましょう！</p>
        <p>正解すると説明と豆知識が読めます 📖</p>
      </div>

      <div className="quiz-options">
        <h3 className="options-title">出題数を選んでね</h3>
        <div className="option-buttons">
          <button className="option-btn" onClick={() => onStart(5)}>
            <span className="option-num">5</span>
            <span className="option-label">問<br /><small>お試し</small></span>
          </button>
          <button className="option-btn" onClick={() => onStart(10)}>
            <span className="option-num">10</span>
            <span className="option-label">問<br /><small>ふつう</small></span>
          </button>
          <button className="option-btn" onClick={() => onStart(totalWeeds)}>
            <span className="option-num">{totalWeeds}</span>
            <span className="option-label">問<br /><small>全問チャレンジ</small></span>
          </button>
        </div>
      </div>

      <div className="start-tips">
        <h4>📌 ヒント</h4>
        <ul>
          <li>選択肢の中から正しい名前を選ぼう</li>
          <li>答えを選んだら解説が表示されるよ</li>
          <li>全問答えるとランクがわかるよ！</li>
        </ul>
      </div>
    </div>
  );
}
