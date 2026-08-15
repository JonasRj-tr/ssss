import React, { useState } from 'react';
import { MessageCircle, MapPin, Clock, Send, Sparkles, Phone, Mail } from 'lucide-react';
import { StoreSettings } from '../../types';

interface ContactSectionProps {
  settings: StoreSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const cleanWaNumber = settings.whatsappNumber.replace(/\D/g, '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const formattedText =
      `*Olá, Arte e Torno Artesanatos! ✨*\n` +
      (name ? `*Nome:* ${name}\n` : '') +
      (phone ? `*Telefone:* ${phone}\n` : '') +
      `*Mensagem:* ${message.trim()}`;

    const waUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
      formattedText
    )}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C4A574] mb-2">
            <Sparkles className="w-4 h-4 text-[#C4A574]" />
            Atendimento Personalizado
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#7A5C3A]">
            Fale com o Ateliê
          </h2>
          <p className="text-sm text-[#4A3C2A]/75 mt-2">
            Tem alguma ideia especial ou deseja encomendar um produto personalizado? Entre em contato diretamente conosco!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Direct WhatsApp & Info Box */}
          <div className="lg:col-span-5 bg-[#7A5C3A] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C4A574]/15 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <h3 className="font-serif text-2xl font-bold text-[#FDFBF7]">
                Arte e Torno Artesanatos
              </h3>
              <p className="text-xs sm:text-sm text-[#F9F5F0]/85 leading-relaxed">
                Estamos prontos para atender você com toda a atenção e carinho que o artesanato merece.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/20 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MessageCircle className="w-4 h-4 text-[#C4A574]" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#C4A574]">WhatsApp / Telefone</span>
                    <a
                      href={`https://wa.me/${cleanWaNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-white font-medium"
                    >
                      {settings.phone || '+55 66 98410-3362'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-[#C4A574]" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#C4A574]">E-mail de Contato</span>
                    <a
                      href={`mailto:${settings.email || 'arteetornoartesanatos@gmail.com'}`}
                      className="hover:underline text-white font-medium break-all"
                    >
                      {settings.email || 'arteetornoartesanatos@gmail.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#C4A574]" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#C4A574]">Localização & Envio</span>
                    <span className="text-white/90">{settings.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-[#C4A574]" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#C4A574]">Horário de Atendimento</span>
                    <span className="text-white/90">{settings.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 relative z-10">
              <a
                id="btn-direct-chat-contact-box"
                href={`https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
                  'Olá! Gostaria de conversar com a equipe da Arte e Torno Artesanatos.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#C4A574] text-[#4A3C2A] font-bold text-sm hover:bg-white transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                Iniciar Conversa no WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#E8D9C5] shadow-lg flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#7A5C3A] mb-4">
                Envie uma Mensagem Rápida
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Seu Nome
                  </label>
                  <input
                    id="contact-name-input"
                    type="text"
                    placeholder="Como podemos te chamar?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Seu WhatsApp
                  </label>
                  <input
                    id="contact-phone-input"
                    type="text"
                    placeholder="(00) 00000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Mensagem ou Encomenda *
                </label>
                <textarea
                  id="contact-message-input"
                  required
                  rows={4}
                  placeholder="Descreva o que você procura ou deseja encomendar..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <button
                id="btn-submit-contact-form"
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#7A5C3A] text-white font-semibold text-xs rounded-xl hover:bg-[#5E4427] transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
              >
                <Send className="w-4 h-4" />
                Enviar Mensagem via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
