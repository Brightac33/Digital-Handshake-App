import React, { useState } from 'react';
import styles from './DisputeUI.module.css';

export const DisputeUI: React.FC<{ agreementId: string }> = ({ agreementId }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={`glass-card ${styles.success}`}>
        <h2 className="text-gradient">Dispute Filed</h2>
        <p>The dispute for agreement #{agreementId} has been recorded. Escrow release is now frozen.</p>
        <button className="btn-primary" onClick={() => setSubmitted(false)}>Back to Agreement</button>
      </div>
    );
  }

  return (
    <div className={`glass-card ${styles.container}`}>
      <h2 className={styles.title}>File a Formal Dispute</h2>
      <p className="text-secondary">Provide evidence to prevent automatic escrow release.</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label>Reason for Dispute</label>
          <select>
            <option>Work not completed</option>
            <option>Quality not as agreed</option>
            <option>Missed deadline</option>
            <option>Other</option>
          </select>
        </div>

        <div className={styles.field}>
          <label>Detailed Explanation</label>
          <textarea rows={4} placeholder="Describe the issue in detail..." required />
        </div>

        <div className={styles.field}>
          <label>Evidence (Images/Docs)</label>
          <div className={styles.uploadArea}>
            <span>Drag evidence files here</span>
          </div>
        </div>

        <div className={styles.warning}>
          <p>⚠️ Filing a dispute will lower your Handshake Score if found frivolous.</p>
        </div>

        <button type="submit" className={styles.disputeBtn}>
          Submit Dispute Record
        </button>
      </form>
    </div>
  );
};
