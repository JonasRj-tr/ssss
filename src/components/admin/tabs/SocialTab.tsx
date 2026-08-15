import React, { useState } from 'react';
import { Instagram, MessageCircle, Mail, Phone, Save, CheckCircle2 } from 'lucide-react';
import { StoreSettings } from '../../../types';

interface SocialTabProps {
  settings: StoreSettings;
  onSaveSettings: (settings: StoreSettings) => Promise<void>;
}

export const SocialTab: React.FC<SocialTabProps> = ({
  settings,
  onSaveSettings
}) => {
  const [formData, setFormData] = useState({
    instagram: settings.instagram || 'https://www.instagram.com/arte_e_torno?igsh=Nzk3c3lzeGlucXh4',
    whatsappNumber: settings.whatsappNumber || '5566984103362',
    email: settings.email || 'arteetornoartesanatos@gmail.com',
    phone: settings.phone || '+55 66 98410-3362'
  });

  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSaveSettings({
        ...settings,
        ...formData
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar redes sociais.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E8D9C5] p-6 sm:p-8 max-w-3xl shadow-xs">
      <div className="border-b border-[#E8D9C5] pb-4 mb-6">
        <h3 className="font-serif font-bold text-lg text-[#7A5C3A]">
          Redes Sociais & Canais de Atendimento
        </h3>
        <p className="text-xs text-[#4A3C2A]/70 mt-1">
          Configuração de links e números integrados ao cabeçalho, rodapé e botões de contato
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
            WhatsApp Oficial de Vendas (Apenas Números com DDI e DDD) *
          </label>
          <div className="relative">
            <MessageCircle className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="admin-social-whatsapp"
              type="text"
              required
              placeholder="5566984103362"
              value={formData.whatsappNumber}
              onChange={(e) =>
                setFormData({ ...formData, whatsappNumber: e.target.value })
              }
              className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
            />
          </div>
          <span className="text-[11px] text-[#4A3C2A]/60 mt-1 block">
            Formato: 55 + DDD (ex: 66) + 9 dígitos (ex: 5566984103362)
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
            Instagram (URL Completa)
          </label>
          <div className="relative">
            <Instagram className="w-4 h-4 text-pink-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="admin-social-instagram"
              type="url"
              placeholder="https://instagram.com/seu_perfil"
              value={formData.instagram}
              onChange={(e) =>
                setFormData({ ...formData, instagram: e.target.value })
              }
              className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
              E-mail de Contato
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-social-email"
                type="email"
                placeholder="contato@atelie.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
              Telefone Exibido
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-social-phone"
                type="text"
                placeholder="(65) 99922-8216"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#E8D9C5]">
          {savedSuccess ? (
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Canais atualizados com sucesso!
            </span>
          ) : (
            <div />
          )}

          <button
            id="btn-save-social-settings"
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427] shadow-md flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Salvando...' : 'Salvar Canais'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
