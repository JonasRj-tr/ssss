import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  whatsappNumber?: string;
  customMessage?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber,
  whatsappNumber,
  customMessage
}) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const activeNumber = (phoneNumber || whatsappNumber || '5566984103362').replace(/\D/g, '');
  const message =
    customMessage ||
    'Olá, Arte e Torno Artesanatos! ✨ Gostaria de tirar uma dúvida sobre os artesanatos.';

  const waUrl = `https://wa.me/${activeNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="bg-[#FDFBF7] text-[#4A3C2A] p-3 rounded-2xl shadow-xl border border-[#C4A574]/30 max-w-[220px] relative text-xs font-medium"
          >
            <button
              id="close-whatsapp-tooltip"
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-[#7A5C3A]/60 hover:text-[#7A5C3A] p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-center gap-1.5 mb-1 text-[#7A5C3A] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Atendimento Online
            </div>
            <p className="text-[#4A3C2A]/80 leading-tight">
              Olá! Posso te ajudar a escolher a peça perfeita?
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        id="btn-floating-whatsapp"
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco no WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#7A5C3A] text-white shadow-xl hover:bg-[#5E4427] hover:scale-105 active:scale-95 transition-all duration-300 ring-4 ring-[#C4A574]/30"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
        </span>
      </a>
    </div>
  );
};
