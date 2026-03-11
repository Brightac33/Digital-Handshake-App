"use client";

import React, { useEffect, useState } from 'react';
import styles from './ReputationScore.module.css';

interface Factor {
  label: string;
  points: number;
  description: string;
  verified: boolean;
}

export const ReputationScore: React.FC = () => {
  const [data, setData] = useState<{ score: number, factors: Factor[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReputation = async () => {
      const userId = localStorage.getItem('userId') || 'mock-user-id';
      try {
        const res = await fetch(`/api/reputation?userId=${userId}`);
        const json = await res.json();
        if (json.success) {
          setData(json);
        }
      } catch (err) {
        console.error('Failed to load reputation');
      } finally {
        setLoading(false);
      }
    };
    fetchReputation();
  }, []);

  if (loading) return <div className={styles.loader}>Calculating Score...</div>;
  if (!data) return null;

  return (
    <div className={`glass-card ${styles.card}`}>
      <div className={styles.header}>
        <div className={styles.scoreCircle}>
           <span className={styles.scoreValue}>{data.score}</span>
           <span className={styles.scoreLabel}>TRUST</span>
        </div>
        <div className={styles.summary}>
           <h3>Handshake Score</h3>
           <p className="text-secondary">Your reputation is locked on the blockchain.</p>
        </div>
      </div>

      <div className={styles.factors}>
        {data.factors.map((f, i) => (
          <div key={i} className={styles.factorItem}>
            <div className={styles.factorHead}>
              <span className={styles.factorLabel}>{f.label}</span>
              <span className={styles.points}>+{f.points}</span>
            </div>
            <p className={styles.factorDesc}>{f.description}</p>
            <div className={`${styles.status} ${f.verified ? styles.verified : styles.pending}`}>
              {f.verified ? 'Verified ✅' : 'Required ⚠️'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
