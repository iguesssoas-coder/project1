import React from 'react';
import Sidebar from './Sidebar';
import StatsGrid from './StatsGrid';
import ActivityList from './ActivityList';
import Flashcards from './Flashcards';
import { todayKanji, totalKanjiCount, totalLearnedCount } from '../../data/kanji';
import './Dashboard.css';

interface DashboardProps {
  currentView: string;
  onViewChange: (view: string) => void;
  selectedLevel: string | null;
  onLevelChange: (level: string | null) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ currentView, onViewChange, selectedLevel, onLevelChange }) => {
  const totalPercentage = Math.round((totalLearnedCount / totalKanjiCount) * 100);

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <header className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <h1>JLPT 한자 정복 로드맵 🏔️</h1>
                  {selectedLevel && (
                    <button 
                      onClick={() => onLevelChange(null)}
                      style={{ 
                        background: 'var(--accent-bg)', 
                        color: 'var(--accent)', 
                        border: '1px solid var(--accent-border)',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                      }}
                    >
                      전체 보기 (현재: {selectedLevel}) ✕
                    </button>
                  )}
                </div>
                <p>전체 {totalKanjiCount}자 중 {totalLearnedCount}자를 마스터하셨습니다!</p>
                
                <div style={{ marginTop: '20px', width: '400px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                    <span style={{ fontWeight: 'bold' }}>전체 목표 달성률</span>
                    <span>{totalPercentage}%</span>
                  </div>
                  <div style={{ width: '100%', height: '12px', background: 'var(--border)', borderRadius: '6px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${totalPercentage}%`, 
                      height: '100%', 
                      background: 'linear-gradient(90deg, var(--accent), #ff3b8f)',
                      transition: 'width 1s ease-out'
                    }} />
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text)', marginTop: '8px' }}>
                    N1 합격까지 약 {totalKanjiCount - totalLearnedCount}자가 남았습니다.
                  </div>
                </div>
              </div>
              
              <div className="today-card" style={{ 
                background: 'var(--bg)', 
                padding: '24px', 
                borderRadius: '16px', 
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow)',
                minWidth: '320px'
              }}>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '64px', fontWeight: 'bold', color: 'var(--accent)', lineHeight: 1 }}>
                    {todayKanji.char}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', color: 'var(--text)', marginBottom: '4px' }}>오늘의 한자 ({todayKanji.level})</div>
                    <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--text-h)' }}>{todayKanji.meaning}</div>
                    <div style={{ marginTop: '8px' }}>
                      <div style={{ fontSize: '13px' }}><span style={{ color: 'var(--text)' }}>音:</span> {todayKanji.onyomi}</div>
                      <div style={{ fontSize: '13px' }}><span style={{ color: 'var(--text)' }}>訓:</span> {todayKanji.kunyomi}</div>
                    </div>
                  </div>
                </div>
                
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text)', marginBottom: '8px' }}>활용 예시</div>
                  {todayKanji.examples.map((ex, i) => (
                    <div key={i} style={{ marginBottom: '6px', fontSize: '14px' }}>
                      <span style={{ fontWeight: '600', color: 'var(--text-h)' }}>{ex.word}</span>
                      <span style={{ color: 'var(--text)', fontSize: '12px', marginLeft: '6px' }}>({ex.reading})</span>
                      <span style={{ marginLeft: '8px', color: 'var(--text)' }}>: {ex.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            </header>

            <section style={{ marginBottom: '32px' }}>
              <h2 style={{ marginBottom: '16px', fontSize: '20px' }}>등급별 상세 학습 현황</h2>
              <StatsGrid selectedLevel={selectedLevel} onLevelChange={onLevelChange} />
            </section>
            
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
              <ActivityList selectedLevel={selectedLevel} />
              <div className="activity-section" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎌</div>
                <h3>등급별 한자 정보</h3>
                <div style={{ textAlign: 'left', fontSize: '13px', color: 'var(--text)', marginTop: '20px' }}>
                  <p>• <strong>N5:</strong> 약 100자</p>
                  <p>• <strong>N4:</strong> 약 300자 (누적)</p>
                  <p>• <strong>N3:</strong> 약 650자 (누적)</p>
                  <p>• <strong>N2:</strong> 약 1,000자 (누적)</p>
                  <p>• <strong>N1:</strong> 약 2,000자 (누적)</p>
                </div>
                <button className="counter" style={{ width: '100%', marginTop: '20px' }}>학습 자료 다운로드</button>
              </div>
            </div>
          </>
        );
      case 'flashcards':
        return <Flashcards selectedLevel={selectedLevel} onLevelChange={onLevelChange} />;
      case 'quiz':
        return (
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <h2>📝 실전 퀴즈</h2>
            <p>준비 중인 기능입니다. 곧 만나보실 수 있습니다!</p>
          </div>
        );
      case 'dictionary':
        return (
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <h2>📖 한자 사전</h2>
            <p>준비 중인 기능입니다. 곧 만나보실 수 있습니다!</p>
          </div>
        );
      case 'achievements':
        return (
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <h2>🏆 나의 성취</h2>
            <p>준비 중인 기능입니다. 곧 만나보실 수 있습니다!</p>
          </div>
        );
      default:
        return <div>페이지를 찾을 수 없습니다.</div>;
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar currentView={currentView} onViewChange={onViewChange} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
