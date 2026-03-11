"use client";

import React, { useEffect, useState } from 'react';
import styles from './Dashboard.module.css';
import { ReputationScore } from '@/components/ReputationScore';

export default function Dashboard() {
  const [agreements, setAgreements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgreements = async () => {
      const userId = localStorage.getItem('userId') || 'mock-user-id';
      try {
        const res = await fetch(`/api/handshake?userId=${userId}`);
        const data = await res.json();
        if (data.success) {
          setAgreements(data.agreements);
        }
      } catch (err) {
        console.error('Fetch failed');
      } finally {
        setLoading(false);
      }
    };
    fetchAgreements();
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.welcome}>
          <h1 className="text-gradient">My Dashboard</h1>
          <div className={styles.headerActions}>
            <a href="/create" className="btn-primary">Create Handshake</a>
          </div>
        </div>
        <div className={styles.stats}>
          <div className="glass-card">
            <label>Escrow Active</label>
            <span className={styles.amount}>
              ${agreements.reduce((sum, a) => sum + (a.status === 'ACTIVE' ? a.value : 0), 0).toLocaleString()}
            </span>
          </div>
        </div>
      </header>

      <div className={styles.layout}>
        <div className={styles.mainContent}>
          <section className={styles.tableSection}>
            <div className="glass-card">
              <h3 className={styles.tableTitle}>Recent Agreements</h3>
          {loading ? (
            <p className={styles.statusMsg}>Loading your handshakes...</p>
          ) : agreements.length === 0 ? (
            <div className={styles.emptyState}>
               <p>No handshakes yet. Start your first agreement to build your score!</p>
               <a href="/create" className="btn-primary">Get Started</a>
            </div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Agreement</th>
                  <th>Status</th>
                  <th>Value</th>
                  <th>Deadline</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {agreements.map(a => (
                  <tr key={a.id}>
                    <td>{a.title}</td>
                    <td>
                      <span className={`${styles.badge} ${styles[a.status.toLowerCase()]}`}>
                        {a.status}
                      </span>
                    </td>
                    <td>${a.value.toLocaleString()}</td>
                    <td>{a.deadline ? new Date(a.deadline).toLocaleDateString() : 'N/A'}</td>
                    <td>
                      <button 
                        className={styles.viewBtn}
                        onClick={() => window.location.href = `/handshake/${a.id}`}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
        </div>

        <aside className={styles.sidebar}>
          <ReputationScore />
        </aside>
      </div>
    </div>
  );
}
