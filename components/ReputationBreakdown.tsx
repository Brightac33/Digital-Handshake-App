import React from 'react';
import styles from './ReputationBreakdown.module.css';

interface Metric {
  label: string;
  value: string;
  percentage: number;
}

const MOCK_METRICS: Metric[] = [
  { label: 'Completed Agreements', value: '12/12', percentage: 100 },
  { label: 'Fulfilled Agreements', value: '10/12', percentage: 83 },
  { label: 'Payment Reliability', value: '98%', percentage: 98 },
  { label: 'Milestone Pace', value: '92%', percentage: 92 },
];

export const ReputationBreakdown: React.FC = () => {
  return (
    <div className={`glass-card ${styles.container}`}>
      <h2 className="text-gradient">Handshake Score Breakdown</h2>
      <p className="text-secondary">Your reputation is built on consistency and trust.</p>

      <div className={styles.scoreCircle}>
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#gradient)" strokeWidth="8" strokeDasharray="210 282" strokeLinecap="round" />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
        </svg>
        <div className={styles.scoreText}>88</div>
      </div>

      <div className={styles.metricsList}>
        {MOCK_METRICS.map(m => (
          <div key={m.label} className={styles.metricRow}>
            <div className={styles.metricHeader}>
              <span>{m.label}</span>
              <span>{m.value}</span>
            </div>
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${m.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
