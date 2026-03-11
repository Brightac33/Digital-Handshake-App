import React, { useState } from 'react';
import styles from './KycVerification.module.css';

export const KycVerification: React.FC = () => {
  const [step, setStep] = useState(1);
  const [uploading, setUploading] = useState(false);

  const nextStep = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setStep(step + 1);
    }, 1500);
  };

  return (
    <div className={`glass-card ${styles.kycCard}`}>
      <h2 className="text-gradient">Identity Verification</h2>
      <p className="text-secondary">Level up your trust score and unlock payments.</p>

      <div className={styles.stepper}>
        {[1, 2, 3].map(s => (
          <div key={s} className={`${styles.step} ${step >= s ? styles.active : ''}`}>
            {s === 1 ? 'Email' : s === 2 ? 'ID Upload' : 'Full KYC'}
          </div>
        ))}
      </div>

      <div className={styles.content}>
        {step === 1 && (
          <div className={styles.stepContent}>
            <h3>Step 1: Contact Verification</h3>
            <p>Verify your email and phone number to reach Tier 1.</p>
            <button onClick={nextStep} className="btn-primary">Verify Email</button>
          </div>
        )}

        {step === 2 && (
          <div className={styles.stepContent}>
            <h3>Step 2: ID Verification</h3>
            <p>Upload a clear photo of your Government ID.</p>
            <div className={styles.uploadBox}>
              {uploading ? 'Scanning document...' : 'Drag & Drop ID here'}
            </div>
            <button onClick={nextStep} className="btn-primary" disabled={uploading}>
              {uploading ? 'Processing...' : 'Upload & Continue'}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className={styles.successContent}>
            <div className={styles.successIcon}>✓</div>
            <h3>Verified (Tier 2)</h3>
            <p>You can now escrow funds and sign high-value agreements.</p>
            <button className="btn-primary">Return to Dashboard</button>
          </div>
        )}
      </div>
    </div>
  );
};
