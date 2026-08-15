import React, { useState } from 'react';
import { Plus, Tag, Trash2, CheckCircle2, Percent, DollarSign, X } from 'lucide-react';
import { Coupon } from '../../../types';

interface CouponsTabProps {
  coupons: Coupon[];
  onSaveCoupon: (coupon: Coupon) => Promise<void>;
  onDeleteCoupon: (code: string) => Promise<void>;
}

export const CouponsTab: React.FC<CouponsTabProps> = ({
  coupons,
  onSaveCoupon,
  onDeleteCoupon
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newCoupon, setNewCoupon] = useState<Partial<Coupon>>({
    code: '',
    type: 'percent',
    value: 10,
    minOrderValue: 0,
    active: true
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoupon.code || !newCoupon.value) {
      alert('Por favor, informe o código e o valor do desconto.');
      return;
    }

    setIsSaving(true);
    try {
      await onSaveCoupon({
        code: newCoupon.code.trim().toUpperCase(),
        type: newCoupon.type || 'percent',
        value: Number(newCoupon.value),
        minOrderValue: Number(newCoupon.minOrderValue || 0),
        active: Boolean(newCoupon.active),
        expiresAt: newCoupon.expiresAt || undefined
      });
      setIsCreating(false);
      setNewCoupon({
        code: '',
        type: 'percent',
        value: 10,
        minOrderValue: 0,
        active: true
      });
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar cupom.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-[#E8D9C5]">
        <div>
          <h3 className="font-serif font-bold text-base text-[#7A5C3A] flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#C4A574]" />
            Cupons de Desconto
          </h3>
          <p className="text-xs text-[#4A3C2A]/70 mt-0.5">
            Crie campanhas e códigos promocionais em porcentagem ou valor fixo
          </p>
        </div>

        <button
          id="btn-add-new-coupon"
          onClick={() => setIsCreating(true)}
          className="px-5 py-2.5 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427] shadow-md flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Cupom</span>
        </button>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-2xl border border-[#E8D9C5] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F9F5F0] text-[#7A5C3A] font-semibold uppercase tracking-wider border-b border-[#E8D9C5]">
              <tr>
                <th className="p-3.5">Código</th>
                <th className="p-3.5">Desconto</th>
                <th className="p-3.5">Pedido Mínimo</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D9C5]/50 text-[#4A3C2A]">
              {coupons.map((c) => (
                <tr key={c.code} className="hover:bg-[#FDFBF7]">
                  <td className="p-3.5 font-mono font-bold text-[#7A5C3A] text-sm">
                    {c.code}
                  </td>
                  <td className="p-3.5 font-semibold">
                    {c.type === 'percent' ? `${c.value}% OFF` : `R$ ${c.value.toFixed(2)} OFF`}
                  </td>
                  <td className="p-3.5">
                    {c.minOrderValue && c.minOrderValue > 0
                      ? `R$ ${c.minOrderValue.toFixed(2)}`
                      : 'Sem valor mínimo'}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                        c.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {c.active ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      id={`btn-delete-coupon-${c.code}`}
                      onClick={() => {
                        if (confirm(`Excluir cupom ${c.code}?`)) {
                          onDeleteCoupon(c.code);
                        }
                      }}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Excluir cupom"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add Coupon */}
      {isCreating && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full p-6 sm:p-8 border border-[#E8D9C5] shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8D9C5] pb-3">
              <h3 className="font-serif font-bold text-base text-[#7A5C3A]">
                Criar Novo Cupom
              </h3>
              <button
                id="btn-close-coupon-modal"
                onClick={() => setIsCreating(false)}
                className="p-1 text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Código do Cupom *
                </label>
                <input
                  id="input-coupon-code"
                  type="text"
                  required
                  placeholder="Ex: ARTE15"
                  value={newCoupon.code || ''}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] uppercase font-mono font-bold focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Tipo de Desconto
                  </label>
                  <select
                    id="select-coupon-type"
                    value={newCoupon.type}
                    onChange={(e) =>
                      setNewCoupon({ ...newCoupon, type: e.target.value as any })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  >
                    <option value="percent">Porcentagem (%)</option>
                    <option value="fixed">Valor Fixo (R$)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Valor do Desconto *
                  </label>
                  <input
                    id="input-coupon-value"
                    type="number"
                    min="1"
                    required
                    value={newCoupon.value || ''}
                    onChange={(e) =>
                      setNewCoupon({ ...newCoupon, value: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Valor Mínimo do Pedido (R$)
                </label>
                <input
                  id="input-coupon-min-order"
                  type="number"
                  min="0"
                  placeholder="0,00 (Sem mínimo)"
                  value={newCoupon.minOrderValue || ''}
                  onChange={(e) =>
                    setNewCoupon({
                      ...newCoupon,
                      minOrderValue: parseFloat(e.target.value) || 0
                    })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <div className="flex items-center pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#4A3C2A]">
                  <input
                    id="checkbox-coupon-active"
                    type="checkbox"
                    checked={newCoupon.active !== false}
                    onChange={(e) =>
                      setNewCoupon({ ...newCoupon, active: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-[#7A5C3A] accent-[#7A5C3A]"
                  />
                  <span>Cupom Ativo Imediatamente</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E8D9C5]">
                <button
                  type="button"
                  id="btn-cancel-coupon-create"
                  onClick={() => setIsCreating(false)}
                  className="px-5 py-2 rounded-xl border border-[#E8D9C5] text-xs font-semibold text-[#4A3C2A]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="btn-save-coupon-submit"
                  disabled={isSaving}
                  className="px-6 py-2 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427]"
                >
                  {isSaving ? 'Salvando...' : 'Criar Cupom'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
