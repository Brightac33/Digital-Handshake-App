"use client";

import React, { useState } from 'react';
import { OnboardingFlow } from '../../components/OnboardingFlow';
import styles from './AuthPage.module.css';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorToken, setTwoFactorToken] = useState('');
  const [requires2FA, setRequires2FA] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, twoFactorToken }),
    });

    const data = await res.json();
    if (data.requiresTwoFactor) {
      setRequires2FA(true);
    } else if (data.success) {
      window.location.href = '/dashboard';
    } else {
      setError(data.error || 'Login failed');
    }
    setLoading(false);
  };

  if (!isLogin) {
    return (
      <div className={styles.wrapper}>
        <OnboardingFlow />
        <p className={styles.toggleText}>
          Already have an account? <button onClick={() => setIsLogin(true)}>Sign In</button>
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={`glass-card ${styles.authCard}`}>
        <h2 className="text-gradient">Welcome Back</h2>
        <p className="text-secondary">Sign in to manage your digital handshakes.</p>

        <form onSubmit={handleLogin} className={styles.form}>
          <input 
            type="email" 
            placeholder="Email Address" 
            className={styles.input} 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            className={styles.input} 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {requires2FA && (
            <div className={styles.twoFactorSection}>
              <label>Authenticator Code</label>
              <input 
                type="text" 
                placeholder="6-digit code" 
                className={styles.input} 
                value={twoFactorToken}
                onChange={(e) => setTwoFactorToken(e.target.value)}
                required
              />
            </div>
          )}

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Signing in...' : requires2FA ? 'Verify & Sign In' : 'Sign In'}
          </button>
        </form>

        <p className={styles.toggleText}>
          Don't have an account? <button onClick={() => setIsLogin(false)}>Create Account</button>
        </p>
      </div>
    </div>
  );
}
