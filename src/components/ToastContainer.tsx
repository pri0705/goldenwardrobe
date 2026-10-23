import React from 'react';
import { useToast } from '../context/ToastContext';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import styles from './ToastContainer.module.css';

const icons = {
  success: <CheckCircle size={20} />,
  warning: <AlertTriangle size={20} />,
  error: <XCircle size={20} />,
  info: <Info size={20} />,
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className={styles.container} role="alert" aria-live="polite">
      {toasts.map(toast => (
        <div key={toast.id} className={`${styles.toast} ${styles[toast.type]}`}>
          <span className={styles.icon}>{icons[toast.type]}</span>
          <p className={styles.message}>{toast.message}</p>
          <button
            onClick={() => dismissToast(toast.id)}
            className={styles.close}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

