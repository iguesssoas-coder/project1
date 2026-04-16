export interface Hanji {
  char: string;
  meaning: string;
  pronunciation: string;
  level: string;
  strokeCount: number;
}

export const todayHanji: Hanji = {
  char: '學',
  meaning: '배울',
  pronunciation: '학',
  level: '8급',
  strokeCount: 16,
};

export const recentHanjiList: Hanji[] = [
  { char: '校', meaning: '학교', pronunciation: '교', level: '8급', strokeCount: 10 },
  { char: '生', meaning: '날', pronunciation: '생', level: '8급', strokeCount: 5 },
  { char: '大', meaning: '큰', pronunciation: '대', level: '8급', strokeCount: 3 },
  { char: '門', meaning: '문', pronunciation: '문', level: '8급', strokeCount: 8 },
];

export const userStats = {
  totalLearned: 125,
  todayGoal: 10,
  todayProgress: 7,
  streak: 15,
  successRate: 92,
};
