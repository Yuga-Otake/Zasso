export interface Weed {
  id: number;
  name: string;         // 和名
  scientificName: string; // 学名
  imageUrl: string;
  description: string;  // 説明
  funFact: string;      // 豆知識
  difficulty: 'easy' | 'normal' | 'hard'; // 難易度
  season: string;       // 見られる季節
  habitat: string;      // 生息場所
}

export interface QuizQuestion {
  weed: Weed;
  choices: string[];    // 4択の選択肢
  correctIndex: number;
}

export interface QuizResult {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}
