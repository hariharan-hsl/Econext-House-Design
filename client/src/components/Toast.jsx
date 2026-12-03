import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

export default function Toast({ open, type = 'success', message, name, onClose, duration = 3000 }) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);

  return (
    <div className="toast-wrap" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {open && (
          <motion.div
            className={`toast ${type}${type === 'success' && name ? ' toast-branded' : ''}`}
            initial={{ opacity: 0, y: -18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            role="status"
          >
            {type === 'success' && name ? (
              <>
                <div className="toast-brand">
                  <Logo size={24} variant="nav" id="toast" />
                </div>
                <p className="toast-title">Thank you, {name}!</p>
                <p className="toast-message">{message}</p>
                <motion.span
                  className="toast-progress"
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: duration / 1000, ease: 'linear' }}
                />
              </>
            ) : message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}