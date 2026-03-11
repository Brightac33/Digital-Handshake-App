import React, { useRef, useState } from 'react';
import styles from './SignaturePad.module.css';

export const SignaturePad: React.FC<{ onSign: (dataUrl: string) => void }> = ({ onSign }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    // Draw logic would go here
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className={`glass-card ${styles.signatureBox}`}>
      <h3>Digital Signature</h3>
      <p className="text-secondary">Sign below to confirm your handshake.</p>
      
      <div className={styles.canvasContainer}>
        <canvas 
          ref={canvasRef}
          onMouseDown={startDrawing}
          width={400}
          height={200}
          className={styles.canvas}
        />
      </div>

      <div className={styles.actions}>
        <button onClick={clear} className={styles.clearBtn}>Clear</button>
        <button onClick={() => onSign('data:image/png;base64,...')} className="btn-primary">
          Confirm Signature
        </button>
      </div>
    </div>
  );
};
