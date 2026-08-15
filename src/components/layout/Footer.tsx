import React from 'react';
import { Instagram, MessageCircle, MapPin, Clock, Lock, Sparkles, Heart, Mail, Phone } from 'lucide-react';
import { Logo } from '../common/Logo';
import { StoreSettings } from '../../types';

interface FooterProps {
  settings: StoreSettings;
  onOpenAdminLogin: () => void;
  onNavigate: (section: string) => void;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onOpenAdminLogin,
  onNavigate,
  onReplayIntro
}) => {
  return (
    <footer className="bg-[#F9F5F0] border-t border-[#E8D9C5] text-[#4A3C2A] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-[#E8D9C5]/80">
          {/* Brand Col */}
          <div className="space-y-4">
            <Logo size="md" />
            <p className="text-sm text-[#4A3C2A]/80 leading-relaxed pt-2">
              Arte que acolhe, decora e emociona. Cada peça é criada artesanalmente com técnica, afeto e cuidado minucioso em cada detalhe.
            </p>

            {/* Admin Area Button - Placed ABOVE Social Media Links */}
            <div className="pt-1">
              <button
                id="footer-btn-open-admin-panel"
                onClick={onOpenAdminLogin}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#E8D9C5]/50 hover:bg-[#7A5C3A] text-[#7A5C3A] hover:text-white text-xs font-semibold transition-all border border-[#C4A574]/40 shadow-xs group"
              >
                <Lock className="w-3.5 h-3.5 text-[#C4A574] group-hover:text-white transition-colors" />
                <span>Área do Administrador</span>
              </button>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center space-x-3 pt-1">
              {settings.instagram && (
                <a
                  id="footer-social-instagram"
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#E8D9C5]/50 hover:bg-[#7A5C3A] text-[#7A5C3A] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              <a
                id="footer-social-whatsapp"
                href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#7A5C3A] text-white hover:bg-[#5E4427] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#7A5C3A] mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C4A574]" />
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  id="footer-nav-inicio"
                  onClick={() => onNavigate('inicio')}
                  className="text-[#4A3C2A]/80 hover:text-[#7A5C3A] transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-vitrine"
                  onClick={() => onNavigate('vitrine')}
                  className="text-[#4A3C2A]/80 hover:text-[#7A5C3A] transition-colors"
                >
                  Vitrine de Produtos
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-categorias"
                  onClick={() => onNavigate('categorias')}
                  className="text-[#4A3C2A]/80 hover:text-[#7A5C3A] transition-colors"
                >
                  Coleções & Categorias
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-depoimentos"
                  onClick={() => onNavigate('depoimentos')}
                  className="text-[#4A3C2A]/80 hover:text-[#7A5C3A] transition-colors"
                >
                  Depoimentos de Clientes
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-sobre"
                  onClick={() => onNavigate('sobre')}
                  className="text-[#4A3C2A]/80 hover:text-[#7A5C3A] transition-colors"
                >
                  Nossa História
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-contato"
                  onClick={() => onNavigate('contato')}
                  className="text-[#4A3C2A]/80 hover:text-[#7A5C3A] transition-colors"
                >
                  Fale Conosco
                </button>
              </li>
              {onReplayIntro && (
                <li className="pt-1">
                  <button
                    id="footer-btn-replay-intro"
                    onClick={onReplayIntro}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8D9C5]/40 hover:bg-[#7A5C3A] text-[#7A5C3A] hover:text-white text-xs font-medium transition-all"
                  >
                    <Sparkles className="w-3 h-3 text-[#C4A574]" />
                    <span>Ver Entrada Luxuosa</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Studio Contact */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#7A5C3A] mb-4">
              Atendimento & Ateliê
            </h4>
            <ul className="space-y-3 text-sm text-[#4A3C2A]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C4A574] flex-shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C4A574] flex-shrink-0 mt-0.5" />
                <span>{settings.workingHours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C4A574] flex-shrink-0" />
                <a
                  href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#7A5C3A] hover:underline"
                >
                  {settings.phone || '+55 66 98410-3362'}
                </a>
              </li>
              {settings.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C4A574] flex-shrink-0" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="font-medium text-[#7A5C3A] hover:underline break-all"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Payment & Security */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#7A5C3A] mb-4">
              Pagamento & Segurança
            </h4>
            <p className="text-xs text-[#4A3C2A]/70 mb-3">
              Aceitamos as principais formas de pagamento com total transparência e segurança:
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-2.5 py-1 text-xs font-semibold bg-white border border-[#E8D9C5] rounded-md text-[#7A5C3A]">
                Pix Instantâneo
              </span>
              <span className="px-2.5 py-1 text-xs font-medium bg-white border border-[#E8D9C5] rounded-md text-[#4A3C2A]">
                Cartões de Crédito
              </span>
              <span className="px-2.5 py-1 text-xs font-medium bg-white border border-[#E8D9C5] rounded-md text-[#4A3C2A]">
                Boleto Bancário
              </span>
            </div>

            {/* Google Verified & Safe Trust Badges */}
            <div className="space-y-2">
              <div className="p-2.5 bg-white rounded-lg border border-[#E8D9C5] flex items-center gap-2.5 text-xs text-[#4A3C2A] shadow-2xs">
                {/* Official Google 4-Color 'G' Logo SVG */}
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-semibold text-[#1a73e8]">Google Safe Browsing</span>
                  <span className="text-[10px] font-bold text-[#1e8e3e] bg-[#e6f4ea] px-1.5 py-0.5 rounded">
                    100% SEGURO
                  </span>
                </div>
              </div>

              <div className="p-2.5 bg-[#E8D9C5]/30 rounded-lg border border-[#E8D9C5] flex items-center gap-2 text-xs text-[#4A3C2A]">
                <Lock className="w-4 h-4 text-[#7A5C3A] flex-shrink-0" />
                <span className="text-[11px] font-medium">SSL 256-Bit • Ambiente Criptografado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A3C2A]/70">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <span>© {new Date().getFullYear()} {settings.storeName || 'Arte e Torno Artesanatos'}. Feito à mão com</span>
            <Heart className="w-3.5 h-3.5 fill-[#7A5C3A] text-[#7A5C3A] inline" />
            <span>no Brasil.</span>
          </div>

          <div className="flex items-center gap-4 text-[#4A3C2A]/60 text-xs">
            <span>Privacidade & Termos</span>
            <span>•</span>
            <span>Atendimento Personalizado</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
