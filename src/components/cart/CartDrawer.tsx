import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, Tag, Truck, Check, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Coupon, StoreSettings, ShippingOption } from '../../types';
import { calculateCorreiosShipping } from '../../utils/correios';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  appliedCoupon: Coupon | null;
  onApplyCoupon: (code: string) => Promise<boolean>;
  onRemoveCoupon: () => void;
  settings: StoreSettings;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  settings
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  // CEP & Correios Freight State
  const [cepInput, setCepInput] = useState('');
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [selectedShippingOption, setSelectedShippingOption] = useState<ShippingOption | null>(null);
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);
  const [shippingCityState, setShippingCityState] = useState<string>('');
  const [shippingError, setShippingError] = useState('');

  const subtotal = items.reduce((acc, item) => {
    const price = item.product.promoPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const isFreeShipping = subtotal >= (settings.freeShippingThreshold || 199);
  
  // Base shipping cost derived from Correios selection, or fallback free threshold / standard
  let shippingCost = 0;
  if (items.length > 0) {
    if (selectedShippingOption) {
      shippingCost = isFreeShipping && selectedShippingOption.id === 'pac' ? 0 : selectedShippingOption.price;
    } else if (isFreeShipping) {
      shippingCost = 0;
    } else {
      // Default initial PAC estimation
      shippingCost = 14.90;
    }
  }

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percent') {
      discountAmount = (subtotal * appliedCoupon.value) / 100;
    } else {
      discountAmount = appliedCoupon.value;
    }
  }
  discountAmount = Math.min(discountAmount, subtotal);

  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const formatBRL = (val: number) => {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const handleApplyCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    setCouponError('');
    setIsApplyingCoupon(true);
    const success = await onApplyCoupon(couponInput.trim().toUpperCase());
    setIsApplyingCoupon(false);

    if (success) {
      setCouponInput('');
    } else {
      setCouponError('Cupom inválido ou expirado.');
    }
  };

  const handleCalculateShippingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawCep = cepInput.replace(/\D/g, '');
    if (rawCep.length !== 8) {
      setShippingError('Digite um CEP válido com 8 dígitos.');
      return;
    }

    setShippingError('');
    setIsCalculatingShipping(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
      const data = await res.json();
      if (data.erro) {
        setShippingError('CEP não encontrado nos Correios.');
      } else {
        setShippingCityState(`${data.localidade}/${data.uf}`);
        const options = calculateCorreiosShipping(
          { state: data.uf, city: data.localidade, cep: data.cep },
          subtotal,
          items,
          settings.freeShippingThreshold || 199
        );
        setShippingOptions(options);
        // Default to PAC or Retirada
        setSelectedShippingOption(options[0]);
      }
    } catch (err) {
      setShippingError('Não foi possível calcular o frete. Tente novamente.');
    } finally {
      setIsCalculatingShipping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col justify-between border-l border-[#E8D9C5]"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E8D9C5] bg-[#F9F5F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#7A5C3A] text-white flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[#7A5C3A] text-lg leading-tight">
                    Sua Sacola
                  </h3>
                  <span className="text-xs text-[#4A3C2A]/70">
                    {items.reduce((acc, i) => acc + i.quantity, 0)} itens selecionados
                  </span>
                </div>
              </div>
              <button
                id="btn-close-cart-drawer"
                onClick={onClose}
                className="p-2 text-[#7A5C3A] hover:bg-white rounded-full transition-colors"
                aria-label="Fechar sacola"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="bg-[#E8D9C5]/40 px-6 py-2.5 border-b border-[#E8D9C5] text-xs">
              {isFreeShipping ? (
                <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>Parabéns! Você ganhou Frete Grátis 🎉</span>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between text-[#4A3C2A] mb-1 font-medium">
                    <span>
                      Faltam{' '}
                      <strong className="text-[#7A5C3A]">
                        {formatBRL((settings.freeShippingThreshold || 199) - subtotal)}
                      </strong>{' '}
                      para Frete Grátis
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#7A5C3A] transition-all duration-300 rounded-full"
                      style={{
                        width: `${Math.min(
                          100,
                          (subtotal / (settings.freeShippingThreshold || 199)) * 100
                        )}%`
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#E8D9C5]/60">
              {items.length === 0 ? (
                <div className="text-center py-16 text-[#4A3C2A]/70 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#F9F5F0] border border-[#E8D9C5] flex items-center justify-center mx-auto text-[#7A5C3A]/50">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-base font-semibold text-[#7A5C3A]">
                    Sua sacola está vazia
                  </h4>
                  <p className="text-xs max-w-xs mx-auto">
                    Navegue pela vitrine e descubra peças únicas feitas com muito carinho!
                  </p>
                </div>
              ) : (
                items.map((item) => {
                  const unitPrice = item.product.promoPrice || item.product.price;
                  const itemTotal = unitPrice * item.quantity;
                  const image =
                    item.product.images && item.product.images.length > 0
                      ? item.product.images[0]
                      : '';

                  return (
                    <div key={item.product.id} className="py-4 flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F9F5F0] border border-[#E8D9C5] flex-shrink-0">
                        <img
                          src={image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-semibold text-[#4A3C2A] truncate">
                          {item.product.name}
                        </h4>
                        <div className="text-xs text-[#7A5C3A] font-bold mt-0.5">
                          {formatBRL(unitPrice)}
                        </div>

                        {/* Quantity Counter */}
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center border border-[#C4A574]/60 rounded-lg bg-white overflow-hidden text-xs">
                            <button
                              id={`cart-decrement-${item.product.id}`}
                              onClick={() =>
                                onUpdateQuantity(item.product.id, item.quantity - 1)
                              }
                              className="px-2 py-0.5 font-bold text-[#7A5C3A] hover:bg-[#F9F5F0]"
                            >
                              -
                            </button>
                            <span className="px-2 py-0.5 font-semibold text-[#4A3C2A]">
                              {item.quantity}
                            </span>
                            <button
                              id={`cart-increment-${item.product.id}`}
                              onClick={() =>
                                onUpdateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="px-2 py-0.5 font-bold text-[#7A5C3A] hover:bg-[#F9F5F0]"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-[11px] text-[#4A3C2A]/60 font-medium ml-auto">
                            Total: {formatBRL(itemTotal)}
                          </span>
                        </div>
                      </div>
                      <button
                        id={`cart-remove-${item.product.id}`}
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-gray-400 hover:text-rose-600 p-1 transition-colors"
                        title="Remover item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Summary & Actions */}
            {items.length > 0 && (
              <div className="p-6 bg-[#F9F5F0] border-t border-[#E8D9C5] space-y-4">
                {/* Coupon Code Section */}
                <div>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-xs text-emerald-800">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-emerald-600" />
                        <span>
                          Cupom <strong>{appliedCoupon.code}</strong> aplicado ({appliedCoupon.type === 'percent' ? `${appliedCoupon.value}%` : `R$ ${appliedCoupon.value}`} OFF)
                        </span>
                      </div>
                      <button
                        id="btn-remove-coupon"
                        onClick={onRemoveCoupon}
                        className="text-xs text-rose-600 hover:underline font-semibold ml-2"
                      >
                        Remover
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCouponSubmit} className="flex gap-2">
                      <input
                        id="coupon-input-cart"
                        type="text"
                        placeholder="Cupom de desconto"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value);
                          setCouponError('');
                        }}
                        className="flex-1 px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] uppercase placeholder:normal-case focus:outline-none focus:border-[#7A5C3A]"
                      />
                      <button
                        id="btn-apply-coupon-cart"
                        type="submit"
                        disabled={isApplyingCoupon || !couponInput.trim()}
                        className="px-4 py-2 bg-[#7A5C3A] text-white text-xs font-semibold rounded-xl hover:bg-[#5E4427] transition-colors disabled:opacity-50"
                      >
                        Aplicar
                      </button>
                    </form>
                  )}
                  {couponError && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {couponError}
                    </p>
                  )}
                </div>

                {/* Correios Shipping Simulator */}
                <div className="border-t border-[#E8D9C5] pt-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-[#7A5C3A] flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#C4A574]" />
                      Calcular Frete Correios
                    </span>
                    {shippingCityState && (
                      <span className="text-[11px] font-medium text-emerald-700">
                        {shippingCityState}
                      </span>
                    )}
                  </div>

                  <form onSubmit={handleCalculateShippingSubmit} className="flex gap-2 mb-2">
                    <input
                      id="input-cart-cep-calc"
                      type="text"
                      placeholder="00000-000"
                      maxLength={9}
                      value={cepInput}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '');
                        if (val.length > 5) {
                          setCepInput(`${val.slice(0, 5)}-${val.slice(5, 8)}`);
                        } else {
                          setCepInput(val);
                        }
                        setShippingError('');
                      }}
                      className="flex-1 px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                    />
                    <button
                      id="btn-calc-cart-freight"
                      type="submit"
                      disabled={isCalculatingShipping || cepInput.replace(/\D/g, '').length < 8}
                      className="px-3.5 py-2 bg-[#FDFBF7] border border-[#C4A574] text-[#7A5C3A] hover:bg-[#7A5C3A] hover:text-white text-xs font-semibold rounded-xl transition-all disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {isCalculatingShipping ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        'Calcular'
                      )}
                    </button>
                  </form>

                  {shippingError && (
                    <p className="text-[11px] text-rose-600 mb-2">{shippingError}</p>
                  )}

                  {shippingOptions.length > 0 && (
                    <div className="space-y-1.5 my-2">
                      {shippingOptions.map((opt) => {
                        const isSelected = selectedShippingOption?.id === opt.id;
                        return (
                          <div
                            key={opt.id}
                            onClick={() => setSelectedShippingOption(opt)}
                            className={`p-2 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                              isSelected
                                ? 'bg-white border-[#7A5C3A] shadow-xs'
                                : 'bg-[#FDFBF7] border-[#E8D9C5] hover:border-[#C4A574]'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                                  isSelected
                                    ? 'border-[#7A5C3A] bg-[#7A5C3A]'
                                    : 'border-[#C4A574]'
                                }`}
                              >
                                {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                              </div>
                              <div>
                                <span className="font-semibold text-[#4A3C2A]">{opt.name}</span>
                                <span className="text-[10px] text-[#4A3C2A]/60 ml-1.5">
                                  ({opt.days})
                                </span>
                              </div>
                            </div>
                            <span className="font-bold text-[#7A5C3A]">
                              {opt.isFree || opt.price === 0 ? (
                                <span className="text-emerald-700 uppercase">Grátis</span>
                              ) : (
                                formatBRL(opt.price)
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Subtotal, Discount, Shipping, Total */}
                <div className="space-y-1.5 text-xs text-[#4A3C2A]/80 border-t border-[#E8D9C5] pt-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatBRL(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Desconto</span>
                      <span>-{formatBRL(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Frete estimado</span>
                    <span className="font-semibold">
                      {shippingCost === 0 ? (
                        <span className="text-emerald-700 font-bold uppercase">Grátis</span>
                      ) : (
                        formatBRL(shippingCost)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#7A5C3A] pt-2 border-t border-[#E8D9C5]">
                    <span>Total Estimado</span>
                    <span>{formatBRL(total)}</span>
                  </div>
                </div>

                {/* Checkout Action Button */}
                <button
                  id="btn-proceed-to-checkout"
                  onClick={() => {
                    onClose();
                    onProceedToCheckout();
                  }}
                  className="w-full py-3.5 px-4 bg-[#7A5C3A] text-white rounded-xl font-semibold text-sm hover:bg-[#5E4427] shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-98"
                >
                  <span>Continuar para Entrega</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
