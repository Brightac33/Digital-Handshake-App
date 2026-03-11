"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import styles from './SignerPage.module.css';

export default function SignerPage() {
  const { id } = useParams();
  const [agreement, setAgreement] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    const fetchAgreement = async () => {
      try {
        const res = await fetch(`/api/handshake/${id}`);
        const data = await res.json();
        if (data.success) {
          setAgreement(data.agreement);
        }
      } catch (err) {
        console.error('Failed to load agreement');
      } finally {
        setLoading(false);
      }
    };
    fetchAgreement();
  }, [id]);

  const handleSign = async () => {
    setLoading(true);
    try {
      const requesterId = localStorage.getItem('userId') || 'mock-recipient-id';
      const res = await fetch(`/api/handshake/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: requesterId }),
      });
      const data = await res.json();
      if (data.success) {
        setSigned(true);
      } else {
        alert(data.error || 'Failed to sign agreement');
      }
    } catch (err) {
      alert('Network error while signing');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className={styles.loader}>Loading Agreement...</div>;
  if (!agreement) return <div className={styles.error}>Agreement not found</div>;

  if (signed) {
    return (
      <div className={styles.container}>
        <div className={`glass-card ${styles.successCard}`}>
          <h2 className="text-gradient">Handshake Sealed!</h2>
          <p>You have successfully signed the agreement. It is now active and anchored to the blockchain.</p>
          <button onClick={() => window.location.href = '/'} className="btn-primary">Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>Digital Handshake</div>
      </header>

      <main className={styles.main}>
        <div className={styles.agreementInfo}>
          <div className={`glass-card ${styles.termsCard}`}>
            <h1>{agreement.title}</h1>
            <p className={styles.author}>Created by {agreement.creator.firstName} {agreement.creator.lastName}</p>
            <div className={styles.termsContent}>
              <pre>{agreement.description}</pre>
            </div>
          </div>

          <div className={`glass-card ${styles.milestonesCard}`}>
            <h3>Payment Milestones</h3>
            <div className={styles.milestoneList}>
              {agreement.milestones.map((m: any) => (
                <div key={m.id} className={styles.milestoneItem}>
                  <span>{m.title}</span>
                  <span className={styles.amount}>${m.amount}</span>
                </div>
              ))}
            </div>
            <div className={styles.total}>
              <span>Total Value</span>
              <span>${agreement.value}</span>
            </div>
          </div>
        </div>

        <aside className={styles.creatorProfile}>
          <div className={`glass-card ${styles.profileCard}`}>
             <h3>Requester Reputation</h3>
             <div className={styles.scoreBox}>
                <span className={styles.score}>{agreement.creator.handshakeScore}</span>
                <label>Handshake Score</label>
             </div>
             <div className={styles.badge}>
                {agreement.creator.kycStatus === 'TIER_3' ? '✅ ID Verified + Bank Linked' : '⚠️ Limited Verification'}
             </div>
             <div className={styles.licenseNote}>
                Professional licenses on file.
             </div>
             <button onClick={handleSign} className={`btn-primary ${styles.signBtn}`} disabled={loading}>
                {loading ? 'Processing...' : 'Accept & Sign Agreement'}
             </button>
             <p className={styles.legalNote}>
                By signing, you agree to the terms above. Funds will be held in escrow.
             </p>
          </div>
        </aside>
      </main>
    </div>
  );
}
