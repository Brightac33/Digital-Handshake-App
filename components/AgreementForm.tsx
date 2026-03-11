import React, { useState } from 'react';
import styles from './AgreementForm.module.css';
import { contractTemplates } from '@/lib/templates';

interface Milestone {
  id: string;
  title: string;
  amount: number;
}

export const AgreementForm: React.FC = () => {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [signingUrl, setSigningUrl] = useState<string | null>(null);

  const handleTemplateChange = (templateId: string) => {
    const template = contractTemplates.find(t => t.id === templateId);
    if (template) {
      setTitle(template.title);
      setDescription(template.content);
      setMilestones(template.recommendedMilestones.map(m => ({
        id: Math.random().toString(),
        title: m,
        amount: 0
      })));
    }
  };

   const addMilestone = () => {
    setMilestones([...milestones, { id: Math.random().toString(), title: '', amount: 0 }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // In a real app, we'd get this from a session/context
      const creatorId = localStorage.getItem('userId') || 'mock-user-id';

      const res = await fetch('/api/handshake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          recipientEmail,
          milestones,
          creatorId
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSigningUrl(data.signingUrl);
      } else {
        alert(data.error || 'Failed to create handshake');
      }
    } catch (err) {
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (signingUrl) {
    return (
      <div className={`glass-card ${styles.container}`}>
        <h2 className="text-gradient">Handshake Ready!</h2>
        <p className="text-secondary">Copy this link and send it to your recipient to seal the deal.</p>
        <div className={styles.shareBox}>
          <input readOnly value={signingUrl} className={styles.shareInput} />
          <button onClick={() => navigator.clipboard.writeText(signingUrl)} className="btn-primary">
            Copy Link
          </button>
        </div>
        <button onClick={() => setSigningUrl(null)} className={styles.secondaryBtn}>
          Create Another
        </button>
      </div>
    );
  }

  return (
    <div className={`glass-card ${styles.container}`}>
      <h2 className="text-gradient">Create Digital Handshake</h2>
      <p className="text-secondary">Define the terms of your trust-based agreement.</p>

      <div className={styles.templatePicker}>
        <label>Professional Templates</label>
        <select onChange={(e) => handleTemplateChange(e.target.value)} className={styles.select}>
          <option value="">-- Select a Template --</option>
          {contractTemplates.map(t => (
            <option key={t.id} value={t.id}>{t.title}</option>
          ))}
        </select>
      </div>
      
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label>Agreement Title</label>
          <input 
            type="text" 
            placeholder="e.g. Website Development Project" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label>Recipient Email</label>
          <input 
            type="email" 
            placeholder="e.g. client@example.com" 
            required
            value={recipientEmail}
            onChange={(e) => setRecipientEmail(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label>Terms & Conditions</label>
          <textarea 
            rows={10} 
            placeholder="Describe the agreement details..." 
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className={styles.section}>
          <h3>Milestones (Optional)</h3>
          {milestones.map((m, idx) => (
            <div key={m.id} className={styles.milestoneRow}>
              <input type="text" placeholder="Milestone Name" />
              <input type="number" placeholder="Amount ($)" />
            </div>
          ))}
          <button type="button" onClick={addMilestone} className={styles.addBtn}>
            + Add Milestone
          </button>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Generate Agreement Link'}
        </button>
      </form>
    </div>
  );
};
