import React, { useState } from 'react';
import { reviewRequiredKanji } from '../../data/kanji';

interface ActivityListProps {
  selectedLevel: string | null;
}

const ActivityList: React.FC<ActivityListProps> = ({ selectedLevel }) => {
  const [showReadings, setShowReadings] = useState<Record<number, boolean>>({});

  const filteredKanji = selectedLevel 
    ? reviewRequiredKanji.filter(k => k.level === selectedLevel)
    : reviewRequiredKanji;

  const toggleReading = (id: number) => {
    setShowReadings(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="activity-section">
      <div className="section-header">
        <h2>{selectedLevel ? `${selectedLevel} ` : ''}복습이 필요한 한자 (SRS)</h2>
        <button className="counter" style={{ margin: 0 }}>일괄 암기 테스트</button>
      </div>
      <table className="activity-table">
        <thead>
          <tr>
            <th>한자</th>
            <th>뜻</th>
            <th>음독/훈독</th>
            <th>숙련도</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {filteredKanji.length > 0 ? (
            filteredKanji.map((kanji, index) => (
              <tr key={index}>
                <td style={{ fontSize: '28px', color: 'var(--accent)', fontWeight: 'bold' }}>{kanji.char}</td>
                <td style={{ fontWeight: '500' }}>{kanji.meaning}</td>
                <td>
                  <div 
                    onClick={() => toggleReading(index)}
                    style={{ 
                      cursor: 'pointer',
                      background: showReadings[index] ? 'transparent' : 'var(--accent-bg)',
                      color: showReadings[index] ? 'inherit' : 'transparent',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      userSelect: 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    {showReadings[index] ? (
                      <>
                        <div style={{ fontSize: '12px', color: 'var(--text)' }}>音: {kanji.onyomi}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text)' }}>訓: {kanji.kunyomi}</div>
                      </>
                    ) : '클릭해서 확인'}
                  </div>
                </td>
                <td>
                  <div style={{ width: '60px', height: '4px', background: 'var(--border)', borderRadius: '2px' }}>
                    <div style={{ width: `${kanji.mastery}%`, height: '100%', background: kanji.mastery < 50 ? '#ef4444' : '#10b981' }} />
                  </div>
                </td>
                <td>
                  <button style={{ padding: '4px 8px', fontSize: '12px', cursor: 'pointer' }}>완료</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: 'var(--text)' }}>
                이 등급에는 현재 복습할 한자가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ActivityList;
