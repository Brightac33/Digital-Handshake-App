"use client";

import React from 'react';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  return (
    <div className={styles.wrapper}>
      <nav className={styles.nav}>
        <div className={styles.logo}>Digital Handshake</div>
        <div className={styles.navLinks}>
          <a href="/dashboard">Dashboard</a>
          <a href="/auth" className="btn-primary">Sign In</a>
        </div>
      </nav>

      <main className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className="text-gradient">Trust, Sealed with a Digital Handshake.</h1>
          <p className="text-secondary">
            Create tamper-proof agreements with built-in escrow and reputation. 
            The simplicity of a handshake, the security of the blockchain.
          </p>
          <div className={styles.heroActions}>
            <a href="/create" className="btn-primary">Create Your First Handshake</a>
            <button className={styles.secondaryBtn}>Learn How It Works</button>
          </div>
        </div>
        <div className={styles.heroImageContainer}>
          <img 
            src="/assets/digital_handshake_hero.png" 
            alt="Digital Handshake" 
            className={styles.heroImage}
          />
          <div className={styles.imageOverlay} />
        </div>
      </main>

      <section className={styles.features}>
        <div className="glass-card">
          <h3>Escrow Protected</h3>
          <p>Funds are held securely until milestones are approved by both parties.</p>
        </div>
        <div className="glass-card">
          <h3>Handshake Score</h3>
          <p>Build your reputation with every successful agreement you complete.</p>
        </div>
        <div className="glass-card">
          <h3>Blockchain Anchored</h3>
          <p>Every agreement is hashed and anchored to Polygon for immutable proof.</p>
        </div>
      </section>
    </div>
  );
}
