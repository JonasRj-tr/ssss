import React, { useState, useEffect } from 'react';
import { X, MapPin, Phone, User, Truck, CreditCard, MessageCircle, CheckCircle2, Loader2, Sparkles, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CartItem, Coupon, StoreSettings, ShippingAddress, Order, OrderItem, ShippingOption } from '../../types';
import { calculateCorreiosShipping } from '../../utils/correios';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  appliedCoupon: Coupon | null;
  settings: StoreSettings;
  onOrderCompleted: (order: Order) => Promise<void>;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  appliedCoupon,
  settings,
  onOrderCompleted,
  onClearCart
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'cash' | 'boleto'>('pix');

  const [address, setAddress] = useState<ShippingAddress>({
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: 'MT'
  });

  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [selectedShippingOption, setSelectedShippingOption] = useState<ShippingOption | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const subtotal = items.reduce((acc, item) => {
    const price = item.product.promoPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const isFreeShipping = subtotal >= (settings.freeShippingThreshold || 199);

  // Recalculate options when address state, subtotal or items change
  useEffect(() => {
    const options = calculateCorreiosShipping(
      { state: address.state || 'MT', city: address.city, cep: address.cep },
      subtotal,
      items,
      settings.freeShippingThreshold || 199
    );
    setShippingOptions(options);

    // Keep same selected method if still present, else default to PAC
    if (!selectedShippingOption) {
      setSelectedShippingOption(options[0]);
    } else {
      const match = options.find((o) => o.id === selectedShippingOption.id);
      if (match) {
        setSelectedShippingOption(match);
      } else {
        setSelectedShippingOption(options[0]);
      }
    }
  }, [address.state, address.city, address.cep, subtotal, items, settings.freeShippingThreshold]);

  const shippingCost = selectedShippingOption ? selectedShippingOption.price : (isFreeShipping ? 0 : 14.90);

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

  // ViaCEP Automatic Lookup
  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawCep = e.target.value.replace(/\D/g, '');
    let formattedCep = rawCep;
    if (rawCep.length > 5) {
      formattedCep = `${rawCep.slice(0, 5)}-${rawCep.slice(5, 8)}`;
    }
    setAddress((prev) => ({ ...prev, cep: formattedCep }));
    setCepError('');

    if (rawCep.length === 8) {
      setIsLoadingCep(true);
      try {
        const res = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
        const data = await res.json();
        if (data.erro) {
          setCepError('CEP não encontrado. Por favor, confira o número.');
        } else {
          const updatedState = (data.uf || 'MT').toUpperCase();
          setAddress((prev) => ({
            ...prev,
            street: data.logradouro || '',
            neighborhood: data.bairro || '',
            city: data.localidade || '',
            state: updatedState
          }));

          const options = calculateCorreiosShipping(
            { state: updatedState, city: data.localidade, cep: data.cep },
            subtotal,
            items,
            settings.freeShippingThreshold || 199
          );
          setShippingOptions(options);
          setSelectedShippingOption(options[0]);
        }
      } catch (err) {
        setCepError('Erro ao consultar CEP. Preencha o endereço manualmente.');
      } finally {
        setIsLoadingCep(false);
      }
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    let formatted = raw;
    if (raw.length <= 10) {
      formatted = raw.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else {
      formatted = raw.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    }
    setCustomerPhone(formatted.trim());
  };

  const generateWhatsAppMessage = (order: Order) => {
    const itemsList = order.items
      .map(
        (i, idx) =>
          `  ${idx + 1}. *${i.productName}* (${i.quantity}x) - ${formatBRL(
            i.price * i.quantity
          )}`
      )
      .join('\n');

    const paymentLabels = {
      pix: 'Pix Instantâneo',
      credit_card: 'Cartão de Crédito',
      cash: 'Dinheiro',
      boleto: 'Boleto Bancário'
    };

    const fullAddress = order.address
      ? `${order.address.street}, Nº ${order.address.number}${
          order.address.complement ? ` (${order.address.complement})` : ''
        } - ${order.address.neighborhood}, ${order.address.city}/${order.address.state} - CEP: ${
          order.address.cep
        }`
      : 'A combinar';

    return `*🛍️ NOVO PEDIDO - ARTE E TORNO ARTESANATOS*\n` +
      `-----------------------------------------\n` +
      `*Código do Pedido:* #${order.id}\n` +
      `*Cliente:* ${order.customerName}\n` +
      `*WhatsApp:* ${order.customerPhone}\n\n` +
      `*📍 Endereço de Entrega:*\n${fullAddress}\n\n` +
      `*📦 Itens do Pedido:*\n${itemsList}\n\n` +
      `-----------------------------------------\n` +
      `*Subtotal:* ${formatBRL(order.subtotal)}\n` +
      (order.discount > 0 ? `*Desconto (Cupom ${order.couponCode || ''}):* -${formatBRL(order.discount)}\n` : '') +
      `*Frete (${order.shippingMethod || 'Correios'}):* ${order.shippingCost === 0 ? 'Grátis' : formatBRL(order.shippingCost)} ${order.shippingDays ? `(${order.shippingDays})` : ''}\n` +
      `*TOTAL DO PEDIDO: ${formatBRL(order.total)}*\n` +
      `*Forma de Pagamento:* ${paymentLabels[order.paymentMethod]}\n` +
      (order.notes ? `*Observações:* ${order.notes}\n` : '') +
      `-----------------------------------------\n` +
      `✨ _Por favor, confirme a disponibilidade e os dados para envio!_`;
  };

  const handleFinalizeOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Por favor, preencha seu Nome e Telefone / WhatsApp.');
      return;
    }

    if (!address.cep || !address.street || !address.number || !address.city) {
      alert('Por favor, preencha todos os campos obrigatórios do endereço de entrega.');
      return;
    }

    setIsSubmitting(true);

    const orderItems: OrderItem[] = items.map((i) => ({
      productId: i.product.id,
      productName: i.product.name,
      price: i.product.promoPrice || i.product.price,
      quantity: i.quantity,
      image: i.product.images[0] || ''
    }));

    const orderId = `MJ-${Date.now().toString().slice(-6)}`;

    const newOrder: Order = {
      id: orderId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: { ...address },
      items: orderItems,
      subtotal,
      shippingCost,
      shippingMethod: selectedShippingOption?.serviceName || 'Correios PAC',
      shippingDays: selectedShippingOption?.days || '',
      discount: discountAmount,
      couponCode: appliedCoupon?.code,
      total,
      paymentMethod,
      status: 'pending',
      source: 'website',
      notes: notes.trim(),
      createdAt: new Date().toISOString()
    };

    try {
      await onOrderCompleted(newOrder);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#7A5C3A', '#C4A574', '#E8D9C5', '#4A3C2A']
        });
      } catch (err) {
        // Safe fallback
      }

      setCompletedOrder(newOrder);
      onClearCart();

      // Open WhatsApp automatically
      const msg = generateWhatsAppMessage(newOrder);
      const cleanWa = settings.whatsappNumber.replace(/\D/g, '');
      const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank');
    } catch (err) {
      console.error('Failed to complete order', err);
      alert('Houve um erro ao registrar o pedido. Você ainda pode enviar via WhatsApp!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyReceiptToClipboard = () => {
    if (!completedOrder) return;
    const msg = generateWhatsAppMessage(completedOrder);
    navigator.clipboard.writeText(msg);
    setCopiedReceipt(true);
    setTimeout(() => setCopiedReceipt(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-[#FDFBF7] rounded-3xl shadow-2xl border border-[#E8D9C5] overflow-hidden my-6"
        >
          {/* Close button */}
          <button
            id="btn-close-checkout-modal"
            onClick={onClose}
            className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-white text-[#7A5C3A] hover:bg-[#F9F5F0] flex items-center justify-center shadow-xs transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* If Order Completed Successfully */}
          {completedOrder ? (
            <div className="p-8 sm:p-12 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C4A574]">
                  Pedido Realizado com Sucesso
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#7A5C3A] mt-1">
                  Obrigado, {completedOrder.customerName}! ✨
                </h2>
                <p className="text-sm text-[#4A3C2A]/80 mt-2 max-w-md mx-auto">
                  Seu pedido <strong className="text-[#7A5C3A]">#{completedOrder.id}</strong> foi gerado e a janela do WhatsApp oficial da loja foi aberta para o envio dos detalhes.
                </p>
              </div>

              {/* Order Receipt Box */}
              <div className="bg-[#F9F5F0] border border-[#E8D9C5] rounded-2xl p-6 text-left max-w-lg mx-auto text-xs space-y-3 text-[#4A3C2A]">
                <div className="flex justify-between font-semibold text-[#7A5C3A] border-b border-[#E8D9C5] pb-2">
                  <span>Resumo do Pedido #{completedOrder.id}</span>
                  <span>{formatBRL(completedOrder.total)}</span>
                </div>
                <div>
                  <strong className="text-[#7A5C3A]">Itens:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-1">
                    {completedOrder.items.map((i, idx) => (
                      <li key={idx}>
                        {i.quantity}x {i.productName} ({formatBRL(i.price * i.quantity)})
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong className="text-[#7A5C3A]">Entrega para:</strong>{' '}
                  {completedOrder.address?.street}, Nº {completedOrder.address?.number} -{' '}
                  {completedOrder.address?.city}/{completedOrder.address?.state}
                </div>
              </div>

              {/* Action Buttons in Success Screen */}
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <a
                  id="btn-reopen-whatsapp-order"
                  href={`https://wa.me/${settings.whatsappNumber.replace(
                    /\D/g,
                    ''
                  )}?text=${encodeURIComponent(generateWhatsAppMessage(completedOrder))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#7A5C3A] text-white font-semibold text-sm rounded-xl hover:bg-[#5E4427] shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  Abrir WhatsApp Novamente
                </a>

                <button
                  id="btn-copy-receipt"
                  onClick={copyReceiptToClipboard}
                  className="px-5 py-3.5 bg-white border border-[#E8D9C5] text-[#4A3C2A] font-semibold text-sm rounded-xl hover:bg-[#F9F5F0] flex items-center justify-center gap-2 transition-colors"
                >
                  {copiedReceipt ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Mensagem Copiada!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#7A5C3A]" />
                      <span>Copiar Resumo</span>
                    </>
                  )}
                </button>
              </div>

              <button
                id="btn-finish-and-close-success"
                onClick={onClose}
                className="text-xs text-[#7A5C3A] font-semibold hover:underline"
              >
                Voltar à Loja
              </button>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleFinalizeOrder} className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C4A574]">
                  <Truck className="w-4 h-4 text-[#C4A574]" />
                  Finalização e Entrega
                </div>
                <h2 className="text-2xl font-serif font-bold text-[#7A5C3A] mt-1">
                  Dados para Envio do Pedido
                </h2>
                <p className="text-xs text-[#4A3C2A]/70 mt-1">
                  Preencha os campos abaixo. Ao finalizar, o pedido será enviado diretamente para nosso WhatsApp oficial.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column: Personal Data & Address */}
                <div className="space-y-4">
                  <h3 className="font-serif font-semibold text-sm text-[#7A5C3A] flex items-center gap-2 border-b border-[#E8D9C5] pb-2">
                    <User className="w-4 h-4 text-[#C4A574]" />
                    1. Identificação
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                      Nome Completo *
                    </label>
                    <input
                      id="input-customer-name"
                      type="text"
                      required
                      placeholder="Ex: Maria Silva"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                      Telefone / WhatsApp *
                    </label>
                    <input
                      id="input-customer-phone"
                      type="text"
                      required
                      placeholder="(65) 99999-9999"
                      value={customerPhone}
                      onChange={handlePhoneChange}
                      maxLength={15}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                    />
                  </div>

                  {/* Address */}
                  <h3 className="font-serif font-semibold text-sm text-[#7A5C3A] flex items-center gap-2 border-b border-[#E8D9C5] pb-2 pt-2">
                    <MapPin className="w-4 h-4 text-[#C4A574]" />
                    2. Endereço de Entrega
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                      CEP (Busca Automática) *
                    </label>
                    <div className="relative">
                      <input
                        id="input-address-cep"
                        type="text"
                        required
                        placeholder="00000-000"
                        value={address.cep}
                        onChange={handleCepChange}
                        maxLength={9}
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                      />
                      {isLoadingCep && (
                        <Loader2 className="w-4 h-4 text-[#7A5C3A] animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
                      )}
                    </div>
                    {cepError && (
                      <p className="text-[11px] text-rose-600 mt-1">{cepError}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                        Rua / Avenida *
                      </label>
                      <input
                        id="input-address-street"
                        type="text"
                        required
                        placeholder="Nome da rua"
                        value={address.street}
                        onChange={(e) =>
                          setAddress({ ...address, street: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                        Número *
                      </label>
                      <input
                        id="input-address-number"
                        type="text"
                        required
                        placeholder="123"
                        value={address.number}
                        onChange={(e) =>
                          setAddress({ ...address, number: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                        Complemento
                      </label>
                      <input
                        id="input-address-complement"
                        type="text"
                        placeholder="Apto, Bloco, etc."
                        value={address.complement || ''}
                        onChange={(e) =>
                          setAddress({ ...address, complement: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                        Bairro *
                      </label>
                      <input
                        id="input-address-neighborhood"
                        type="text"
                        required
                        placeholder="Bairro"
                        value={address.neighborhood}
                        onChange={(e) =>
                          setAddress({ ...address, neighborhood: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                        Cidade *
                      </label>
                      <input
                        id="input-address-city"
                        type="text"
                        required
                        placeholder="Cidade"
                        value={address.city}
                        onChange={(e) =>
                          setAddress({ ...address, city: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                        UF *
                      </label>
                      <input
                        id="input-address-state"
                        type="text"
                        required
                        placeholder="MT"
                        value={address.state}
                        onChange={(e) =>
                          setAddress({ ...address, state: e.target.value.toUpperCase() })
                        }
                        maxLength={2}
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] uppercase focus:outline-none focus:border-[#7A5C3A]"
                      />
                    </div>
                  </div>

                  {/* Correios Shipping Method Option Selector */}
                  <div className="pt-2">
                    <label className="block text-xs font-semibold text-[#7A5C3A] mb-2 flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#C4A574]" />
                      Opções de Envio (Correios Automático)
                    </label>

                    <div className="space-y-2">
                      {shippingOptions.map((opt) => {
                        const isSelected = selectedShippingOption?.id === opt.id;
                        return (
                          <div
                            key={opt.id}
                            id={`shipping-option-${opt.id}`}
                            onClick={() => setSelectedShippingOption(opt)}
                            className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                              isSelected
                                ? 'bg-white border-[#7A5C3A] shadow-xs'
                                : 'bg-[#F9F5F0] border-[#E8D9C5] hover:border-[#C4A574]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  isSelected
                                    ? 'border-[#7A5C3A] bg-[#7A5C3A]'
                                    : 'border-[#C4A574]'
                                }`}
                              >
                                {isSelected && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                )}
                              </div>
                              <div>
                                <div className="font-semibold text-[#4A3C2A]">
                                  {opt.serviceName}
                                </div>
                                <div className="text-[11px] text-[#4A3C2A]/60">
                                  Prazo estimado: {opt.days}
                                </div>
                              </div>
                            </div>
                            <div className="text-right font-bold text-[#7A5C3A]">
                              {opt.isFree || opt.price === 0 ? (
                                <span className="text-emerald-700 uppercase">Grátis</span>
                              ) : (
                                formatBRL(opt.price)
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: Payment & Summary */}
                <div className="space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-semibold text-sm text-[#7A5C3A] flex items-center gap-2 border-b border-[#E8D9C5] pb-2">
                      <CreditCard className="w-4 h-4 text-[#C4A574]" />
                      3. Forma de Pagamento
                    </h3>

                    <div className="grid grid-cols-2 gap-2.5 mt-3">
                      <button
                        type="button"
                        id="btn-payment-pix"
                        onClick={() => setPaymentMethod('pix')}
                        className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                          paymentMethod === 'pix'
                            ? 'bg-[#7A5C3A] text-white border-[#7A5C3A] shadow-xs'
                            : 'bg-white text-[#4A3C2A] border-[#E8D9C5] hover:border-[#C4A574]'
                        }`}
                      >
                        <span>⚡ Pix Instantâneo</span>
                        <span className="text-[10px] opacity-80">Chave direta ou QR</span>
                      </button>

                      <button
                        type="button"
                        id="btn-payment-card"
                        onClick={() => setPaymentMethod('credit_card')}
                        className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                          paymentMethod === 'credit_card'
                            ? 'bg-[#7A5C3A] text-white border-[#7A5C3A] shadow-xs'
                            : 'bg-white text-[#4A3C2A] border-[#E8D9C5] hover:border-[#C4A574]'
                        }`}
                      >
                        <span>💳 Cartão de Crédito</span>
                        <span className="text-[10px] opacity-80">Até 12x parcelado</span>
                      </button>
                    </div>

                    <div className="mt-4">
                      <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                        Observações do Pedido (Opcional)
                      </label>
                      <textarea
                        id="input-order-notes"
                        rows={2}
                        placeholder="Ex: Nome a ser personalizado na peça, cor preferencial, etc."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                      />
                    </div>
                  </div>

                  {/* Order Summary Box */}
                  <div className="bg-[#F9F5F0] border border-[#E8D9C5] rounded-2xl p-4 space-y-2">
                    <h4 className="font-serif font-bold text-xs text-[#7A5C3A] uppercase tracking-wider">
                      Resumo da Compra ({items.length} itens)
                    </h4>
                    <div className="divide-y divide-[#E8D9C5]/50 text-xs text-[#4A3C2A]/80">
                      <div className="flex justify-between py-1">
                        <span>Subtotal</span>
                        <span className="font-semibold">{formatBRL(subtotal)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between py-1 text-emerald-700 font-semibold">
                          <span>Desconto ({appliedCoupon?.code})</span>
                          <span>-{formatBRL(discountAmount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-1">
                        <span>Frete</span>
                        <span className="font-semibold">
                          {shippingCost === 0 ? (
                            <span className="text-emerald-700 font-bold uppercase">Grátis</span>
                          ) : (
                            formatBRL(shippingCost)
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 text-base font-bold text-[#7A5C3A]">
                        <span>Total a Pagar</span>
                        <span>{formatBRL(total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Finalize Button */}
                  <button
                    id="btn-finalize-order-submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-[#7A5C3A] text-white rounded-2xl font-semibold text-sm hover:bg-[#5E4427] shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processando Pedido...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-5 h-5" />
                        <span>Finalizar Pedido via WhatsApp</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
