export interface Kanji {
  char: string;
  meaning: string;
  onyomi: string;
  kunyomi: string;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  examples: { word: string; reading: string; meaning: string }[];
  mastery: number;
}

export interface LevelInfo {
  total: number;
  learned: number;
  description: string;
  target: string;
}

export const jlptLevelDetails: Record<string, LevelInfo> = {
  N5: { 
    total: 103, 
    learned: 80, 
    description: '기초 한자', 
    target: '숫자, 요일, 가족 등 아주 기본적인 생활 단어' 
  },
  N4: { 
    total: 181, 
    learned: 45, 
    description: '초급 한자', 
    target: '일상생활에서 자주 쓰이는 기초적인 어휘와 문장' 
  },
  N3: { 
    total: 361, 
    learned: 12, 
    description: '중급 한자', 
    target: '일상적인 상황에서 사용되는 신문 기사나 정보의 이해' 
  },
  N2: { 
    total: 365, 
    learned: 0, 
    description: '상급 중급', 
    target: '폭넓은 상황에서 쓰이는 다소 어려운 논리적 문장 이해' 
  },
  N1: { 
    total: 1126, 
    learned: 0, 
    description: '고급 한자', 
    target: '추상적이고 복잡한 논설문 및 비즈니스 전문 용어' 
  },
};

// 합계 계산 (총 약 2,136자)
export const totalKanjiCount = Object.values(jlptLevelDetails).reduce((acc, curr) => acc + curr.total, 0);
export const totalLearnedCount = Object.values(jlptLevelDetails).reduce((acc, curr) => acc + curr.learned, 0);

export const todayKanji: Kanji = {
  char: '新',
  meaning: '새롭다',
  onyomi: 'シン',
  kunyomi: 'あたら・しい',
  level: 'N4',
  mastery: 65,
  examples: [
    { word: '新聞', reading: 'しんぶん', meaning: '신문' },
    { word: '新人', reading: 'しんじん', meaning: '신인' },
    { word: '新しい', reading: 'あたらしい', meaning: '새롭다' },
  ],
};

export const reviewRequiredKanji: Kanji[] = [
  { char: '食', meaning: '먹다', onyomi: 'ショク', kunyomi: 'た・べる', level: 'N5', mastery: 40, examples: [
    { word: '食事', reading: 'しょくじ', meaning: '식사' },
    { word: '食べる', reading: 'たべる', meaning: '먹다' }
  ] },
  { char: '行', meaning: '가다', onyomi: 'コウ', kunyomi: 'い・く', level: 'N5', mastery: 85, examples: [
    { word: '銀行', reading: 'ぎんこう', meaning: '은행' },
    { word: '行く', reading: 'いく', meaning: '가다' }
  ] },
  { char: '電', meaning: '전기', onyomi: 'デン', kunyomi: '-', level: 'N5', mastery: 30, examples: [
    { word: '電車', reading: 'でんしゃ', meaning: '전철' },
    { word: '電話', reading: 'でんわ', meaning: '전화' }
  ] },
  { char: '水', meaning: '물', onyomi: 'スイ', kunyomi: 'みず', level: 'N5', mastery: 95, examples: [
    { word: '水曜日', reading: 'すいようび', meaning: '수요일' },
    { word: '水', reading: 'みず', meaning: '물' }
  ] },
  { char: '木', meaning: '나무', onyomi: 'モク', kunyomi: 'き', level: 'N5', mastery: 70, examples: [
    { word: '木曜日', reading: 'もくようび', meaning: '목요일' },
    { word: '木', reading: 'き', meaning: '나무' }
  ] },
];

export const flashcardKanji: Kanji[] = [
  ...reviewRequiredKanji,
  { char: '日', meaning: '날/해', onyomi: 'ニチ', kunyomi: 'ひ', level: 'N5', mastery: 100, examples: [] },
  { char: '月', meaning: '달', onyomi: 'ゲツ', kunyomi: 'つき', level: 'N5', mastery: 90, examples: [] },
  { char: '火', meaning: '불', onyomi: 'カ', kunyomi: 'ひ', level: 'N5', mastery: 80, examples: [] },
];
