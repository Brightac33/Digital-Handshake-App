import React, { useState } from 'react';
import styles from './OnboardingFlow.module.css';

export const OnboardingFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState<string | null>(null);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Form State
  const [basicInfo, setBasicInfo] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [licenseInfo, setLicenseInfo] = useState({ type: 'General Contractor', identifier: '', state: '', expiry: '' });
  const [otpToken, setOtpToken] = useState('');

  const handleSignup = async () => {
    setLoading(true);
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(basicInfo),
    });
    const data = await res.json();
    if (data.userId) {
      setUserId(data.userId);
      setStep(2);
    }
    setLoading(false);
  };

  const handleLicenses = async () => {
    setLoading(true);
    await fetch('/api/auth/licenses', {
      method: 'POST',
      body: JSON.stringify({ userId, ...licenseInfo }),
    });
    setStep(3);
    setLoading(false);
  };

  const handleBankLink = async () => {
    setLoading(true);
    await fetch('/api/auth/bank-link', {
      method: 'POST',
      body: JSON.stringify({ userId, institutionName: 'Chase', accountLast4: '9876' }),
    });
    const res = await fetch('/api/auth/2fa/setup', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    });
    const data = await res.json();
    setQrCode(data.qrCode);
    setStep(4);
    setLoading(false);
  };

  const handleVerify2FA = async () => {
    setLoading(true);
    // In this simulation, we'll just verify locally for the onboarding phase
    // Real verify would hit an API
    if (otpToken.length === 6) {
       window.location.href = '/dashboard';
    } else {
       alert('Please enter a valid 6-digit code');
    }
    setLoading(false);
  };

  return (
    <div className={`glass-card ${styles.container}`}>
      <div className={styles.header}>
        <h2 className="text-gradient">Complete Your Profile</h2>
        <p className="text-secondary">Provide your professional details to start signing handshakes.</p>
      </div>

      <div className={styles.progress}>
        {[1, 2, 3, 4].map(s => (
          <div key={s} className={`${styles.dot} ${step >= s ? styles.active : ''}`} />
        ))}
      </div>

      <div className={styles.content}>
        {step === 1 && (
          <div className={styles.step}>
            <h3>Basic Information</h3>
            <div className={styles.fieldGroup}>
              <input 
                type="text" 
                placeholder="First Name" 
                className={styles.input} 
                value={basicInfo.firstName}
                onChange={(e) => setBasicInfo({ ...basicInfo, firstName: e.target.value })}
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                className={styles.input} 
                value={basicInfo.lastName}
                onChange={(e) => setBasicInfo({ ...basicInfo, lastName: e.target.value })}
              />
            </div>
            <input 
              type="email" 
              placeholder="Email Address" 
              className={styles.input} 
              value={basicInfo.email}
              onChange={(e) => setBasicInfo({ ...basicInfo, email: e.target.value })}
            />
            <input 
              type="password" 
              placeholder="Create Password" 
              className={styles.input} 
              value={basicInfo.password}
              onChange={(e) => setBasicInfo({ ...basicInfo, password: e.target.value })}
            />
            <button onClick={handleSignup} className="btn-primary" disabled={loading}>
              {loading ? 'Processing...' : 'Continue'}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className={styles.step}>
            <h3>Professional Licensing</h3>
            <p className="text-secondary">Add any professional licenses (Contractor, Locksmith, etc.)</p>
            <div className={styles.licenseList}>
               <select 
                 className={styles.select}
                 value={licenseInfo.type}
                 onChange={(e) => setLicenseInfo({ ...licenseInfo, type: e.target.value })}
               >
                 <option>General Contractor</option>
                 <option>Locksmith</option>
                 <option>Commercial Driver (CDL)</option>
                 <option>Electrician</option>
                 <option>Plumber</option>
                 <option>Other</option>
               </select>
               <div className={styles.inputWrapper}>
                 <label className={styles.label}>License Number</label>
                 <input 
                   type="text" 
                   placeholder="e.g. 12345678" 
                   className={styles.input} 
                   value={licenseInfo.identifier}
                   onChange={(e) => setLicenseInfo({ ...licenseInfo, identifier: e.target.value })}
                 />
               </div>

               <div className={styles.inputWrapper}>
                 <label className={styles.label}>Issuing State</label>
                 <select 
                   className={styles.select}
                   value={licenseInfo.state}
                   onChange={(e) => setLicenseInfo({ ...licenseInfo, state: e.target.value })}
                 >
                   <option value="">-- Select State --</option>
                   <option>Alabama</option><option>Alaska</option><option>Arizona</option><option>Arkansas</option>
                   <option>California</option><option>Colorado</option><option>Connecticut</option><option>Delaware</option>
                   <option>Florida</option><option>Georgia</option><option>Hawaii</option><option>Idaho</option>
                   <option>Illinois</option><option>Indiana</option><option>Iowa</option><option>Kansas</option>
                   <option>Kentucky</option><option>Louisiana</option><option>Maine</option><option>Maryland</option>
                   <option>Massachusetts</option><option>Michigan</option><option>Minnesota</option><option>Mississippi</option>
                   <option>Missouri</option><option>Montana</option><option>Nebraska</option><option>Nevada</option>
                   <option>New Hampshire</option><option>New Jersey</option><option>New Mexico</option><option>New York</option>
                   <option>North Carolina</option><option>North Dakota</option><option>Ohio</option><option>Oklahoma</option>
                   <option>Oregon</option><option>Pennsylvania</option><option>Rhode Island</option><option>South Carolina</option>
                   <option>South Dakota</option><option>Tennessee</option><option>Texas</option><option>Utah</option>
                   <option>Vermont</option><option>Virginia</option><option>Washington</option><option>West Virginia</option>
                   <option>Wisconsin</option><option>Wyoming</option>
                 </select>
               </div>

               <div className={styles.inputWrapper}>
                 <label className={styles.label}>Expiration Date</label>
                 <input 
                   type="date" 
                   className={styles.input} 
                   value={licenseInfo.expiry}
                   onChange={(e) => setLicenseInfo({ ...licenseInfo, expiry: e.target.value })}
                 />
               </div>
            </div>
            <button onClick={handleLicenses} className="btn-primary" disabled={loading}>
              {loading ? 'Processing...' : 'Verify Licenses'}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className={styles.step}>
            <h3>Link Bank Account</h3>
            <p className="text-secondary">Securely link your bank for escrow payments via Plaid.</p>
            <div className={styles.bankMock}>
               <img src="/assets/plaid-logo.svg" alt="Plaid" className={styles.plaidLogo} />
               <button onClick={handleBankLink} className={styles.linkBtn} disabled={loading}>
                 {loading ? 'Connecting...' : 'Connect via Plaid'}
               </button>
            </div>
            <button onClick={() => setStep(4)} className={styles.skipBtn}>Skip for Now</button>
          </div>
        )}

        {step === 4 && (
          <div className={styles.step}>
            <h3>Setup 2FA</h3>
            <p className="text-secondary">Scan the QR code with Google Authenticator or Authy.</p>
            <div className={styles.qrMock}>
               {qrCode ? (
                 <img src={qrCode} alt="2FA QR Code" />
               ) : (
                 'Generating QR Code...'
               )}
            </div>
            <input 
              type="text" 
              placeholder="6-digit pulse code" 
              className={styles.input} 
              value={otpToken}
              onChange={(e) => setOtpToken(e.target.value)}
            />
            <button onClick={handleVerify2FA} className="btn-primary" disabled={loading}>
              {loading ? 'Verifying...' : 'Confirm Setup'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
