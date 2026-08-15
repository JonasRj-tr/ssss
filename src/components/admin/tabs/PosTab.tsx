import React, { useState } from 'react';
import { ShoppingBag, Search, Plus, Minus, Trash2, DollarSign, CreditCard, Sparkles, CheckCircle2, Printer, MessageCircle, User } from 'lucide-react';
import { Product, Order, OrderItem } from '../../../types';

interface PosTabProps {
  products: Product[];
  onCompleteSale: (order: Order) => Promise<void>;
  whatsappStore: string;
}

export const PosTab: React.FC<PosTabProps> = ({
  products,
  onCompleteSale,
  whatsappStore
}) => {
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'cash' | 'boleto'>('pix');
  const [manualDiscount, setManualDiscount] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<Order | null>(null);

  const categories = ['Todos', ...Array.from(new Set(products.map((p) => p.category)))];

  const availableProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    return matchesSearch && matchesCat && p.active;
  });

  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) {
      alert('Produto esgotado no estoque.');
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          alert('Quantidade máxima em estoque atingida.');
          return prev;
        }
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            if (nextQty <= 0) return null;
            if (nextQty > item.product.stock) {
              alert('Quantidade solicitada ultrapassa estoque.');
              return item;
            }
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter(Boolean) as { product: Product; quantity: number }[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const subtotal = cart.reduce((acc, item) => {
    const price = item.product.promoPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const total = Math.max(0, subtotal - (manualDiscount || 0));

  const formatBRL = (val: number) => {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const handleFinalizePdv = async () => {
    if (cart.length === 0) {
      alert('Adicione pelo menos um item à venda.');
      return;
    }

    setIsProcessing(true);
    const orderId = `PDV-${Date.now().toString().slice(-6)}`;
    const items: OrderItem[] = cart.map((i) => ({
      productId: i.product.id,
      productName: i.product.name,
      price: i.product.promoPrice || i.product.price,
      quantity: i.quantity,
      image: i.product.images[0] || ''
    }));

    const order: Order = {
      id: orderId,
      customerName: customerName.trim() || 'Cliente Balcão / Feira',
      customerPhone: customerPhone.trim() || '',
      items,
      subtotal,
      shippingCost: 0,
      discount: manualDiscount || 0,
      total,
      paymentMethod,
      status: 'confirmed',
      source: 'pdv',
      notes: 'Venda realizada diretamente no balcão / PDV',
      createdAt: new Date().toISOString()
    };

    try {
      await onCompleteSale(order);
      setLastCompletedOrder(order);
      setCart([]);
      setCustomerName('');
      setCustomerPhone('');
      setManualDiscount(0);
    } catch (err) {
      console.error(err);
      alert('Erro ao finalizar venda.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* PDV Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] flex items-center justify-between">
        <div>
          <h3 className="font-serif font-bold text-base text-[#7A5C3A] flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C4A574]" />
            Ponto de Venda & Feiras (PDV)
          </h3>
          <p className="text-xs text-[#4A3C2A]/70 mt-0.5">
            Lançamento ágil de vendas presenciais com baixa instantânea no estoque
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Product Selector Catalog (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-[#E8D9C5] flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="input-search-pdv-catalog"
                type="text"
                placeholder="Buscar artesanato..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>
            <select
              id="select-category-pdv"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filtrar por categoria no PDV"
              className="px-3 py-2 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Product Items Grid for Quick Tap */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[520px] overflow-y-auto pr-1">
            {availableProducts.map((p) => {
              const activePrice = p.promoPrice || p.price;
              const isOutOfStock = p.stock <= 0;

              return (
                <button
                  key={p.id}
                  id={`btn-pdv-add-${p.id}`}
                  disabled={isOutOfStock}
                  onClick={() => handleAddToCart(p)}
                  className={`bg-white rounded-xl border border-[#E8D9C5] p-2.5 text-left transition-all hover:border-[#7A5C3A] hover:shadow-xs flex flex-col justify-between ${
                    isOutOfStock ? 'opacity-50 cursor-not-allowed' : 'active:scale-97'
                  }`}
                >
                  <div className="aspect-square w-full rounded-lg overflow-hidden bg-[#F9F5F0] mb-2">
                    <img
                      src={
                        p.images && p.images[0]
                          ? p.images[0]
                          : 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=200&q=80'
                      }
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-xs font-semibold text-[#4A3C2A] line-clamp-1">
                      {p.name}
                    </h4>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="font-bold text-[#7A5C3A] text-xs">
                        {formatBRL(activePrice)}
                      </span>
                      <span className="text-[10px] text-[#4A3C2A]/60 font-medium">
                        {p.stock} un.
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Current Sale Register (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E8D9C5] p-5 space-y-4 shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#7A5C3A] border-b border-[#E8D9C5] pb-2 flex items-center justify-between">
              <span>Itens da Venda ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
              {cart.length > 0 && (
                <button
                  id="btn-clear-pdv-cart"
                  onClick={() => setCart([])}
                  className="text-rose-600 text-xs font-normal hover:underline"
                >
                  Limpar
                </button>
              )}
            </h4>

            {/* Cart list in PDV */}
            <div className="max-h-56 overflow-y-auto divide-y divide-[#E8D9C5]/50 my-2">
              {cart.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#4A3C2A]/60">
                  Nenhum produto adicionado. Toque nos itens ao lado para incluir na venda.
                </div>
              ) : (
                cart.map((item) => {
                  const price = item.product.promoPrice || item.product.price;
                  return (
                    <div key={item.product.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[#4A3C2A] truncate">
                          {item.product.name}
                        </div>
                        <div className="text-[11px] text-[#7A5C3A]">
                          {formatBRL(price)} x {item.quantity} = {formatBRL(price * item.quantity)}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          id={`btn-pdv-minus-${item.product.id}`}
                          onClick={() => handleUpdateQuantity(item.product.id, -1)}
                          className="w-6 h-6 rounded-md bg-[#F9F5F0] border border-[#E8D9C5] text-[#7A5C3A] font-bold flex items-center justify-center hover:bg-[#E8D9C5]"
                        >
                          -
                        </button>
                        <span className="font-bold w-5 text-center">{item.quantity}</span>
                        <button
                          id={`btn-pdv-plus-${item.product.id}`}
                          onClick={() => handleUpdateQuantity(item.product.id, 1)}
                          className="w-6 h-6 rounded-md bg-[#F9F5F0] border border-[#E8D9C5] text-[#7A5C3A] font-bold flex items-center justify-center hover:bg-[#E8D9C5]"
                        >
                          +
                        </button>
                        <button
                          id={`btn-pdv-remove-${item.product.id}`}
                          onClick={() => handleRemoveItem(item.product.id)}
                          className="p-1 text-gray-400 hover:text-rose-600 ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Customer Information (Optional) */}
            <div className="pt-2 border-t border-[#E8D9C5] space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4A3C2A]">
                    Cliente (Opcional)
                  </label>
                  <input
                    id="input-pdv-customer-name"
                    type="text"
                    placeholder="Nome"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-lg text-[#4A3C2A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4A3C2A]">
                    WhatsApp (Opcional)
                  </label>
                  <input
                    id="input-pdv-customer-phone"
                    type="text"
                    placeholder="(65) 99999-9999"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-lg text-[#4A3C2A]"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-[11px] font-semibold text-[#4A3C2A] mb-1">
                  Forma de Pagamento
                </label>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`py-1.5 rounded-lg border font-semibold ${
                      paymentMethod === 'pix'
                        ? 'bg-[#7A5C3A] text-white border-[#7A5C3A]'
                        : 'bg-[#F9F5F0] text-[#4A3C2A] border-[#E8D9C5]'
                    }`}
                  >
                    Pix
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('credit_card')}
                    className={`py-1.5 rounded-lg border font-semibold ${
                      paymentMethod === 'credit_card'
                        ? 'bg-[#7A5C3A] text-white border-[#7A5C3A]'
                        : 'bg-[#F9F5F0] text-[#4A3C2A] border-[#E8D9C5]'
                    }`}
                  >
                    Cartão
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`py-1.5 rounded-lg border font-semibold ${
                      paymentMethod === 'cash'
                        ? 'bg-[#7A5C3A] text-white border-[#7A5C3A]'
                        : 'bg-[#F9F5F0] text-[#4A3C2A] border-[#E8D9C5]'
                    }`}
                  >
                    Dinheiro
                  </button>
                </div>
              </div>

              {/* Manual Discount */}
              <div className="flex items-center justify-between pt-1">
                <label className="text-[11px] font-semibold text-[#4A3C2A]">
                  Desconto Avulso (R$)
                </label>
                <input
                  id="input-pdv-discount"
                  type="number"
                  min="0"
                  step="0.5"
                  value={manualDiscount || ''}
                  placeholder="0,00"
                  onChange={(e) => setManualDiscount(parseFloat(e.target.value) || 0)}
                  className="w-24 px-2 py-1 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-lg text-right font-semibold text-[#7A5C3A]"
                />
              </div>
            </div>
          </div>

          {/* Totals & Submit */}
          <div className="pt-3 border-t border-[#E8D9C5] space-y-3">
            <div className="space-y-1 text-xs text-[#4A3C2A]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatBRL(subtotal)}</span>
              </div>
              {manualDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Desconto</span>
                  <span>-{formatBRL(manualDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#7A5C3A] pt-1 border-t border-[#E8D9C5]">
                <span>Total a Receber</span>
                <span>{formatBRL(total)}</span>
              </div>
            </div>

            <button
              id="btn-finalize-pdv-sale"
              disabled={cart.length === 0 || isProcessing}
              onClick={handleFinalizePdv}
              className="w-full py-3.5 bg-[#7A5C3A] text-white rounded-xl font-semibold text-xs hover:bg-[#5E4427] shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isProcessing ? 'Gravando Venda...' : 'Finalizar Venda & Baixar Estoque'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sale Confirmation Dialog */}
      {lastCompletedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full p-6 border border-[#E8D9C5] shadow-2xl text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif font-bold text-lg text-[#7A5C3A]">
              Venda #{lastCompletedOrder.id} Concluída!
            </h4>
            <p className="text-xs text-[#4A3C2A]/80">
              Valor de <strong>{formatBRL(lastCompletedOrder.total)}</strong> registrado com sucesso e estoque atualizado.
            </p>

            <div className="flex justify-center gap-3 pt-2">
              <button
                id="btn-close-pdv-receipt"
                onClick={() => setLastCompletedOrder(null)}
                className="px-5 py-2.5 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427]"
              >
                Nova Venda
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
