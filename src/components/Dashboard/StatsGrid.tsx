import React from 'react';
import { jlptLevelDetails, type LevelInfo } from '../../data/kanji';

interface LevelCardProps {
  level: string;
  info: LevelInfo;
  isSelected: boolean;
  onClick: () => void;
}

const LevelCard: React.FC<LevelCardProps> = ({ level, info, isSelected, onClick }) => {
  const percentage = Math.round((info.learned / info.total) * 100);
  const remaining = info.total - info.learned;
  
  return (
    <div 
      className={`stat-card ${isSelected ? 'selected' : ''}`} 
      onClick={onClick}
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%',
        cursor: 'pointer',
        border: isSelected ? '2px solid var(--accent)' : '1px solid var(--border)',
        transform: isSelected ? 'translateY(-4px)' : 'none',
        boxShadow: isSelected ? 'var(--shadow)' : 'none',
        transition: 'all 0.2s ease'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ 
          background: isSelected ? 'var(--accent)' : 'var(--border)', 
          color: isSelected ? 'white' : 'var(--text)', 
          padding: '2px 10px', 
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: 'bold',
          transition: 'all 0.2s'
        }}>{level}</span>
        <span style={{ fontSize: '12px', color: 'var(--text)' }}>{info.description}</span>
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'var(--text-h)' }}>
          {percentage}%
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text)' }}>
          {info.learned} / {info.total}자 (남은 한자: {remaining}자)
        </div>
      </div>

      <div style={{ 
        width: '100%', 
        height: '8px', 
        background: 'var(--border)', 
        borderRadius: '4px',
        overflow: 'hidden',
        marginBottom: '16px'
      }}>
        <div style={{ 
          width: `${percentage}%`, 
          height: '100%', 
          background: 'var(--accent)',
          transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
        }} />
      </div>

      <div style={{ 
        fontSize: '11px', 
        color: 'var(--text)', 
        background: 'var(--accent-bg)', 
        padding: '8px', 
        borderRadius: '6px',
        lineHeight: '1.4',
        marginTop: 'auto'
      }}>
        <strong>목표:</strong> {info.target}
      </div>
    </div>
  );
};

interface StatsGridProps {
  selectedLevel: string | null;
  onLevelChange: (level: string | null) => void;
}

const StatsGrid: React.FC<StatsGridProps> = ({ selectedLevel, onLevelChange }) => {
  return (
    <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
      {Object.entries(jlptLevelDetails).map(([level, info]) => (
        <LevelCard 
          key={level} 
          level={level} 
          info={info} 
          isSelected={selectedLevel === level}
          onClick={() => onLevelChange(selectedLevel === level ? null : level)}
        />
      ))}
    </div>
  );
};

export default StatsGrid;
