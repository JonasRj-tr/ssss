import React, { useState } from 'react';
import { Settings, Save, CheckCircle2, Truck, Store, Clock, MapPin, PackageCheck, Zap, ShieldCheck } from 'lucide-react';
import { StoreSettings } from '../../../types';

interface SettingsTabProps {
  settings: StoreSettings;
  onSaveSettings: (settings: StoreSettings) => Promise<void>;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  settings,
  onSaveSettings
}) => {
  const [formData, setFormData] = useState<StoreSettings>({ ...settings });
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSaveSettings({
        ...formData,
        freeShippingThreshold: Number(formData.freeShippingThreshold || 199)
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar configurações.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E8D9C5] p-6 sm:p-8 max-w-3xl shadow-xs">
      <div className="border-b border-[#E8D9C5] pb-4 mb-6">
        <h3 className="font-serif font-bold text-lg text-[#7A5C3A] flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#C4A574]" />
          Configurações Gerais da Loja & Frete Correios
        </h3>
        <p className="text-xs text-[#4A3C2A]/70 mt-1">
          Ajuste as regras de entrega automática dos Correios, limites de frete grátis e dados da loja
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Store Info */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider flex items-center gap-1.5">
            <Store className="w-4 h-4 text-[#C4A574]" />
            Dados Institucionais
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Nome da Loja / Ateliê
              </label>
              <input
                id="input-settings-storename"
                type="text"
                value={formData.storeName}
                onChange={(e) =>
                  setFormData({ ...formData, storeName: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Slogan / Tagline
              </label>
              <input
                id="input-settings-tagline"
                type="text"
                value={formData.tagline || ''}
                onChange={(e) =>
                  setFormData({ ...formData, tagline: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Endereço Físico do Ateliê
              </label>
              <input
                id="input-settings-address"
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Horário de Funcionamento
              </label>
              <input
                id="input-settings-workinghours"
                type="text"
                value={formData.workingHours}
                onChange={(e) =>
                  setFormData({ ...formData, workingHours: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>
          </div>
        </div>

        {/* Correios Shipping settings */}
        <div className="space-y-4 pt-4 border-t border-[#E8D9C5]">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#C4A574]" />
              Cálculo de Frete Automático (Correios)
            </h4>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
              <ShieldCheck className="w-3 h-3" />
              Cálculo Ativo
            </span>
          </div>

          <div className="p-4 bg-[#F9F5F0] border border-[#E8D9C5] rounded-2xl space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#7A5C3A] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <PackageCheck className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#4A3C2A]">
                  Integração Automática Correios (PAC e SEDEX)
                </p>
                <p className="text-[11px] text-[#4A3C2A]/70 leading-relaxed">
                  O valor e prazo do frete são calculados <strong>automaticamente em tempo real</strong> quando o cliente informa o CEP de entrega no carrinho ou finalização. O sistema consulta o CEP de destino e gera as opções <strong>PAC (Econômico)</strong>, <strong>SEDEX (Expresso)</strong> e <strong>Retirada no Ateliê</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                CEP de Origem do Ateliê
              </label>
              <input
                id="input-settings-origin-cep"
                type="text"
                maxLength={9}
                placeholder="78000-000"
                value={formData.originCep || '78000-000'}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    originCep: e.target.value
                  })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
              <span className="text-[11px] text-[#4A3C2A]/60 mt-1 block">
                Ponto de partida para o cálculo dos prazos e distâncias
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Valor Mínimo para Frete Grátis (R$)
              </label>
              <input
                id="input-settings-freeshipping"
                type="number"
                min="0"
                step="1"
                value={formData.freeShippingThreshold}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    freeShippingThreshold: parseFloat(e.target.value) || 0
                  })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
              <span className="text-[11px] text-[#4A3C2A]/60 mt-1 block">
                Acima deste valor, a modalidade PAC torna-se 100% gratuita para o cliente
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#E8D9C5]">
          {savedSuccess ? (
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Configurações salvas com sucesso!
            </span>
          ) : (
            <div />
          )}

          <button
            id="btn-save-general-settings"
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427] shadow-md flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Salvando...' : 'Salvar Alterações'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
