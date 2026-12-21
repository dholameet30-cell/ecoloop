import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts } = useApp();

  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast"
          style={{
            borderLeftColor: toast.type === 'error' ? '#fb7185' : '#34d399',
          }}
        >
          {toast.type === 'error' ? (
            <AlertCircle size={18} color="#fb7185" />
          ) : (
            <CheckCircle2 size={18} color="#34d399" />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}