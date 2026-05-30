import { useEffect } from 'react';
import { ToastState } from '../types';

type ToastProps = {
  toast: ToastState;
  onDismiss: () => void;
};

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const borderColor = toast.variant === 'success' ? '#16A34A' : '#4F46E5';

  return (
    <div
      className="fixed bottom-6 right-6 z-50 animate-slide-up bg-card border border-border rounded-[10px] pl-4 pr-5 py-3.5 max-w-sm"
      style={{ borderLeftWidth: 3, borderLeftColor: borderColor }}
    >
      <p className="text-[13px] font-medium text-primary">{toast.message}</p>
    </div>
  );
}
