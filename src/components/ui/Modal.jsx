import { useEffect } from 'react';

export default function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/60 p-0 sm:p-6"
    >
      <div className="bg-bg w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-sm overflow-y-auto relative animate-[fadeIn_200ms_ease-out]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-2xl text-secondary hover:text-primary z-10"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
