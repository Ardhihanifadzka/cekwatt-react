import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ConfirmDialog({ title, message, action, onConfirm, onCancel }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onCancel]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-20 grid place-items-center bg-ink/50 p-4">
      <div role="alertdialog" aria-modal="true" aria-label={title} className="card w-full max-w-sm p-5">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-sm">{message}</p>
        <div className="mt-5 flex justify-end gap-2 text-sm font-semibold">
          <button autoFocus onClick={onCancel} className="border border-line px-4 py-2">Batal</button>
          <button onClick={onConfirm} className="bg-boros px-4 py-2 text-white">{action}</button>
        </div>
      </div>
    </motion.div>
  );
}
