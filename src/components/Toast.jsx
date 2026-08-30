import { useState, createContext, useContext, useCallback, useRef } from 'react';

/**
 * Toast notification system — context provider + useToast() hook.
 * Shows auto-dismissing notifications for success/error/info feedback.
 */

const ToastContext = createContext(null);

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const remove = useCallback((id) => {
    clearTimeout(timers.current[id]);
    delete timers.current[id];
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const add = useCallback(({ message, type = 'info', duration = 4000 }) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    timers.current[id] = setTimeout(() => remove(id), duration);
    return id;
  }, [remove]);

  const toast = useCallback(
    (message, type) => add({ message, type }),
    [add]
  );
  toast.success = (msg) => add({ message: msg, type: 'success' });
  toast.error = (msg) => add({ message: msg, type: 'error' });
  toast.info = (msg) => add({ message: msg, type: 'info' });

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <ToastContainer toasts={toasts} remove={remove} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

function ToastContainer({ toasts, remove }) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-[80px] left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 max-w-[420px] w-[90%] pointer-events-none"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={() => remove(t.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  const icons = {
    success: 'check_circle',
    error: 'error',
    info: 'info',
  };
  const colors = {
    success: { bg: 'rgba(57, 197, 187, 0.15)', border: 'rgba(57, 197, 187, 0.4)', icon: '#39c5bb' },
    error: { bg: 'rgba(186, 26, 26, 0.15)', border: 'rgba(186, 26, 26, 0.4)', icon: '#ba1a1a' },
    info: { bg: 'rgba(43, 127, 255, 0.15)', border: 'rgba(43, 127, 255, 0.4)', icon: '#2b7fff' },
  };

  const c = colors[toast.type] || colors.info;

  return (
    <div
      role="alert"
      className="pointer-events-auto flex items-center gap-3 py-3.5 px-5 rounded-md backdrop-blur-[16px] shadow-lg animate-toast-in cursor-pointer"
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
      }}
      onClick={onDismiss}
    >
      <span className="ms text-xl" style={{ color: c.icon }}>{icons[toast.type]}</span>
      <span className="flex-1 text-xs font-medium text-text">{toast.message}</span>
      <span className="ms text-base text-outline cursor-pointer">close</span>
    </div>
  );
}
