import React, { useState } from 'react';
import { flashcardKanji } from '../../data/kanji';

interface FlashcardsProps {
  selectedLevel: string | null;
  onLevelChange: (level: string | null) => void;
}

const Flashcards: React.FC<FlashcardsProps> = ({ selectedLevel, onLevelChange }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredKanji = selectedLevel 
    ? flashcardKanji.filter(k => k.level === selectedLevel)
    : flashcardKanji;

  const currentKanji = filteredKanji[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredKanji.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredKanji.length) % filteredKanji.length);
  };

  if (filteredKanji.length === 0) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>🎴 암기 카드 학습</h2>
        <p style={{ marginTop: '20px' }}>{selectedLevel} 등급에 해당하는 학습 데이터가 아직 없습니다.</p>
        <button className="counter" onClick={() => onLevelChange(null)} style={{ marginTop: '20px' }}>
          전체 등급 보기
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <h2>🎴 암기 카드 학습</h2>
        {selectedLevel && (
          <span style={{ 
            background: 'var(--accent)', 
            color: 'white', 
            padding: '2px 10px', 
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>{selectedLevel}</span>
        )}
      </div>
      
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ 
          width: '320px', 
          height: '400px', 
          perspective: '1000px',
          cursor: 'pointer',
          marginBottom: '32px'
        }}
      >
        <div style={{ 
          position: 'relative',
          width: '100%',
          height: '100%',
          textAlign: 'center',
          transition: 'transform 0.6s',
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          boxShadow: 'var(--shadow)',
          borderRadius: '24px',
          background: 'var(--bg)',
          border: '1px solid var(--border)'
        }}>
          {/* Front */}
          <div style={{ 
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '24px'
          }}>
            <div style={{ fontSize: '14px', color: 'var(--text)', marginBottom: '12px' }}>{currentKanji.level}</div>
            <div style={{ fontSize: '100px', fontWeight: 'bold', color: 'var(--accent)' }}>{currentKanji.char}</div>
            <div style={{ position: 'absolute', bottom: '24px', fontSize: '14px', color: 'var(--text)' }}>클릭해서 뒤집기</div>
          </div>

          {/* Back */}
          <div style={{ 
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            transform: 'rotateY(180deg)',
            background: 'var(--accent-bg)',
            borderRadius: '24px',
            padding: '24px'
          }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-h)', marginBottom: '16px' }}>{currentKanji.meaning}</div>
            <div style={{ textAlign: 'left', width: '100%', marginBottom: '24px' }}>
              <div style={{ marginBottom: '8px' }}><span style={{ color: 'var(--text)', fontWeight: '600' }}>音:</span> {currentKanji.onyomi}</div>
              <div><span style={{ color: 'var(--text)', fontWeight: '600' }}>訓:</span> {currentKanji.kunyomi}</div>
            </div>
            
            {currentKanji.examples.length > 0 && (
              <div style={{ textAlign: 'left', width: '100%', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text)', marginBottom: '8px' }}>활용 예시</div>
                {currentKanji.examples.map((ex, i) => (
                  <div key={i} style={{ fontSize: '13px', marginBottom: '4px' }}>
                    <strong>{ex.word}</strong> <span style={{ color: 'var(--text)', fontSize: '11px' }}>({ex.reading})</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <button className="counter" onClick={handlePrev}>이전</button>
        <div style={{ fontSize: '14px', fontWeight: '500' }}>{currentIndex + 1} / {flashcardKanji.length}</div>
        <button className="counter" onClick={handleNext}>다음</button>
      </div>
    </div>
  );
};

export default Flashcards;
