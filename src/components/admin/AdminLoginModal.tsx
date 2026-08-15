import React, { useState } from 'react';
import { X, Lock, Mail, Key, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from '../common/Logo';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, pass: string) => Promise<boolean>;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLogin
}) => {
  const [email, setEmail] = useState('admin@x.com');
  const [password, setPassword] = useState('admin4321');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const success = await onLogin(email.trim(), password);
      if (success) {
        onClose();
      } else {
        setErrorMsg('Credenciais inválidas. Verifique o e-mail e senha.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Erro ao realizar login.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = () => {
    setEmail('admin@x.com');
    setPassword('admin4321');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-[#FDFBF7] rounded-3xl shadow-2xl border border-[#E8D9C5] overflow-hidden p-8"
        >
          {/* Close button */}
          <button
            id="btn-close-admin-login"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center space-y-3 mb-6">
            <div className="flex justify-center">
              <Logo size="md" variant="vertical" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A5C3A]/10 text-[#7A5C3A] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7A5C3A]" />
              Área Administrativa Restrita
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                E-mail do Administrador
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Senha de Acesso
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                {errorMsg}
              </div>
            )}

            {/* Quick credentials hint */}
            <div className="p-3 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] text-[11px] text-[#4A3C2A]/80 flex items-center justify-between">
              <span>
                Padrão: <strong>admin@x.com</strong> / <strong>admin4321</strong>
              </span>
              <button
                type="button"
                id="btn-quick-fill-credentials"
                onClick={handleQuickFill}
                className="text-[#7A5C3A] font-semibold hover:underline"
              >
                Preencher
              </button>
            </div>

            <button
              id="btn-admin-login-submit"
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-[#7A5C3A] text-white rounded-xl font-semibold text-xs hover:bg-[#5E4427] transition-all duration-200 shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Autenticando...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Entrar no Painel</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
