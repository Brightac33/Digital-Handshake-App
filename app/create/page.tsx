"use client";

import React from 'react';
import { AgreementForm } from '../../components/AgreementForm';
import styles from './CreatePage.module.css';

export default function CreateHandshakePage() {
  return (
    <div className={styles.wrapper}>
      <nav className={styles.nav}>
        <a href="/" className={styles.backLink}>← Back to Home</a>
        <div className={styles.logo}>Digital Handshake</div>
      </nav>
      
      <main className={styles.content}>
        <AgreementForm />
      </main>
    </div>
  );
}
