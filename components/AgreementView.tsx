import React from 'react';
import styles from './AgreementView.module.css';

interface AgreementProps {
  agreement: {
    id: string;
    title: string;
    description: string;
    status: string;
    blockchainHash: string;
    polygonTx: string;
  };
}

export const AgreementView: React.FC<AgreementProps> = ({ agreement }) => {
  return (
    <div className={styles.wrapper}>
      <div className={`glass-card ${styles.mainCard}`}>
        <div className={styles.header}>
          <span className={`${styles.badge} ${styles[agreement.status.toLowerCase()]}`}>
            {agreement.status}
          </span>
          <h1 className="text-gradient">{agreement.title}</h1>
        </div>

        <div className={styles.content}>
          <h3>Terms</h3>
          <p>{agreement.description}</p>
        </div>

        <div className={styles.milestonesSection}>
          <h3>Milestones & Escrow</h3>
          <div className={styles.milestoneList}>
            {/* Example Milestone Row */}
            <div className={styles.milestoneRow}>
              <span>Milestone 1: Prototype</span>
              <span className={styles.amount}>$500</span>
              <div className={styles.actions}>
                <button className={styles.approveBtn}>Approve Quality</button>
                <button className="btn-primary">Release Funds</button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.blockchainAnchor}>
          <div className={styles.anchorHeader}>
            <img src="/icons/polygon-logo.svg" alt="Polygon" className={styles.chainIcon} />
            <span>Blockchain Anchor Verified</span>
          </div>
          <div className={styles.hashRow}>
            <label>SHA256 Hash:</label>
            <code>{agreement.blockchainHash}</code>
          </div>
          <div className={styles.hashRow}>
            <label>Polygon TX:</label>
            <a href={`https://polygonscan.com/tx/${agreement.polygonTx}`} target="_blank" rel="noreferrer">
              {agreement.polygonTx.substring(0, 20)}...
            </a>
          </div>
        </div>
      </div>

      <div className={`glass-card ${styles.shareCard}`}>
        <h3>Verify & Sign</h3>
        <p className="text-secondary">Scan this QR code to sign on another device.</p>
        <div className={styles.qrPlaceholder}>
          {/* QR Code would be rendered here */}
          <div className={styles.mockQr}>[QR CODE]</div>
        </div>
        <button className="btn-primary" style={{ width: '100%' }}>
          Copy Secure Link
        </button>
      </div>
    </div>
  );
};
