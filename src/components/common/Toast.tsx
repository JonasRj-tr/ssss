import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: string;
  text: string;
  type?: ToastType;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      id="toast-notifications-container"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const type = toast.type || 'info';
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-start justify-between p-4 rounded-xl shadow-lg border backdrop-blur-md transition-all ${
                type === 'success'
                  ? 'bg-[#FDFBF7]/95 border-[#C4A574]/40 text-[#4A3C2A]'
                  : type === 'error'
                  ? 'bg-rose-50/95 border-rose-200 text-rose-900'
                  : type === 'warning'
                  ? 'bg-amber-50/95 border-amber-200 text-amber-900'
                  : 'bg-[#F9F5F0]/95 border-[#E8D9C5] text-[#4A3C2A]'
              }`}
            >
              <div className="flex items-start gap-3">
                {type === 'success' && (
                  <div className="w-8 h-8 rounded-full bg-[#7A5C3A]/10 flex items-center justify-center flex-shrink-0 text-[#7A5C3A]">
                    <CheckCircle2 className="w-5 h-5 text-[#7A5C3A]" />
                  </div>
                )}
                {type === 'error' && (
                  <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 text-rose-600">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                )}
                {type === 'warning' && (
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 text-amber-700">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                )}
                {type === 'info' && (
                  <div className="w-8 h-8 rounded-full bg-[#C4A574]/20 flex items-center justify-center flex-shrink-0 text-[#7A5C3A]">
                    <Info className="w-5 h-5 text-[#7A5C3A]" />
                  </div>
                )}
                <div className="pt-0.5">
                  <p className="text-sm font-medium leading-snug">{toast.text}</p>
                </div>
              </div>
              <button
                id={`toast-dismiss-${toast.id}`}
                onClick={() => onDismiss(toast.id)}
                className="ml-3 text-[#7A5C3A]/60 hover:text-[#7A5C3A] p-1 rounded-md transition-colors"
                title="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
