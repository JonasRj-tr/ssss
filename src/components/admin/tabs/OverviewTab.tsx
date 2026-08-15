import React from 'react';
import { Package, Sparkles, AlertTriangle, TrendingUp, DollarSign, ShoppingBag, Clock, CheckCircle2 } from 'lucide-react';
import { Product, Order } from '../../../types';

interface OverviewTabProps {
  products: Product[];
  orders: Order[];
  onSelectTab: (tab: string) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  products,
  orders,
  onSelectTab,
  onUpdateOrderStatus
}) => {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.active).length;
  const featuredProducts = products.filter((p) => p.featured && p.active).length;
  const lowStockProducts = products.filter((p) => p.stock <= 3 && p.stock > 0);
  const outOfStockProducts = products.filter((p) => p.stock <= 0);

  const totalRevenue = orders.reduce((acc, o) => acc + (o.total || 0), 0);
  const recentOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 5);

  const formatBRL = (val: number) => {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const statusBadges: Record<Order['status'], { label: string; class: string }> = {
    pending: { label: 'Pendente', class: 'bg-amber-100 text-amber-800' },
    confirmed: { label: 'Confirmado', class: 'bg-blue-100 text-blue-800' },
    shipped: { label: 'Enviado', class: 'bg-indigo-100 text-indigo-800' },
    delivered: { label: 'Entregue', class: 'bg-emerald-100 text-emerald-800' },
    cancelled: { label: 'Cancelado', class: 'bg-rose-100 text-rose-800' }
  };

  return (
    <div className="space-y-8">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Products */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-[#4A3C2A]/70 uppercase tracking-wider">
              Total de Produtos
            </span>
            <div className="text-2xl font-serif font-bold text-[#7A5C3A] mt-1">
              {totalProducts}
            </div>
            <span className="text-[11px] text-emerald-700 font-medium">
              {activeProducts} ativos na vitrine
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#7A5C3A]/10 text-[#7A5C3A] flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Featured Products */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-[#4A3C2A]/70 uppercase tracking-wider">
              Peças em Destaque
            </span>
            <div className="text-2xl font-serif font-bold text-[#7A5C3A] mt-1">
              {featuredProducts}
            </div>
            <span className="text-[11px] text-[#C4A574] font-medium">
              Aparecem no topo
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#C4A574]/20 text-[#7A5C3A] flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-[#4A3C2A]/70 uppercase tracking-wider">
              Estoque Baixo / Zerado
            </span>
            <div className="text-2xl font-serif font-bold text-amber-700 mt-1">
              {lowStockProducts.length + outOfStockProducts.length}
            </div>
            <span className="text-[11px] text-rose-600 font-medium">
              {outOfStockProducts.length} esgotados
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Total Orders / Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-[#4A3C2A]/70 uppercase tracking-wider">
              Volume de Pedidos
            </span>
            <div className="text-2xl font-serif font-bold text-[#7A5C3A] mt-1">
              {formatBRL(totalRevenue)}
            </div>
            <span className="text-[11px] text-[#4A3C2A]/80 font-medium">
              {orders.length} pedidos registrados
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Quick Action Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          id="btn-shortcut-products"
          onClick={() => onSelectTab('products')}
          className="p-4 rounded-xl bg-[#F9F5F0] border border-[#E8D9C5] hover:border-[#7A5C3A] text-left flex items-center gap-3 transition-colors"
        >
          <Package className="w-5 h-5 text-[#7A5C3A]" />
          <div>
            <div className="text-xs font-bold text-[#7A5C3A]">Adicionar Novo Produto</div>
            <div className="text-[11px] text-[#4A3C2A]/70">Cadastrar fotos, preços e estoque</div>
          </div>
        </button>

        <button
          id="btn-shortcut-pdv"
          onClick={() => onSelectTab('pos')}
          className="p-4 rounded-xl bg-[#F9F5F0] border border-[#E8D9C5] hover:border-[#7A5C3A] text-left flex items-center gap-3 transition-colors"
        >
          <ShoppingBag className="w-5 h-5 text-[#7A5C3A]" />
          <div>
            <div className="text-xs font-bold text-[#7A5C3A]">Abrir PDV (Venda Rápida)</div>
            <div className="text-[11px] text-[#4A3C2A]/70">Venda presencial com baixa no estoque</div>
          </div>
        </button>

        <button
          id="btn-shortcut-coupons"
          onClick={() => onSelectTab('coupons')}
          className="p-4 rounded-xl bg-[#F9F5F0] border border-[#E8D9C5] hover:border-[#7A5C3A] text-left flex items-center gap-3 transition-colors"
        >
          <Sparkles className="w-5 h-5 text-[#7A5C3A]" />
          <div>
            <div className="text-xs font-bold text-[#7A5C3A]">Criar Cupom Promocional</div>
            <div className="text-[11px] text-[#4A3C2A]/70">Gerar descontos em % ou R$</div>
          </div>
        </button>
      </div>

      {/* Low stock alerts list */}
      {(lowStockProducts.length > 0 || outOfStockProducts.length > 0) && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3 text-amber-900 font-semibold text-xs uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-700" />
            Atenção ao Estoque dos Artesanatos
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[...outOfStockProducts, ...lowStockProducts].slice(0, 6).map((prod) => (
              <div
                key={prod.id}
                className="bg-white p-3 rounded-xl border border-amber-200 flex items-center justify-between text-xs"
              >
                <span className="font-medium text-[#4A3C2A] truncate max-w-[180px]">
                  {prod.name}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                    prod.stock <= 0
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {prod.stock <= 0 ? 'Esgotado' : `${prod.stock} un.`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Orders Section */}
      <div className="bg-white rounded-2xl border border-[#E8D9C5] overflow-hidden shadow-xs">
        <div className="p-5 border-b border-[#E8D9C5] flex items-center justify-between">
          <div>
            <h3 className="font-serif font-bold text-base text-[#7A5C3A]">
              Pedidos Recentes
            </h3>
            <span className="text-xs text-[#4A3C2A]/70">
              Acompanhamento de pedidos feitos no site ou via PDV
            </span>
          </div>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#4A3C2A]/60">
            Nenhum pedido registrado ainda.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F9F5F0] text-[#7A5C3A] font-semibold uppercase tracking-wider border-b border-[#E8D9C5]">
                <tr>
                  <th className="p-3.5">Código</th>
                  <th className="p-3.5">Cliente</th>
                  <th className="p-3.5">Origem</th>
                  <th className="p-3.5">Itens</th>
                  <th className="p-3.5">Total</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D9C5]/50 text-[#4A3C2A]">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FDFBF7]">
                    <td className="p-3.5 font-bold text-[#7A5C3A]">#{order.id}</td>
                    <td className="p-3.5">
                      <div className="font-semibold">{order.customerName}</div>
                      <div className="text-[10px] text-[#4A3C2A]/60">{order.customerPhone}</div>
                    </td>
                    <td className="p-3.5 uppercase font-medium text-[10px]">
                      {order.source === 'pdv' ? 'PDV Físico' : 'Site / WhatsApp'}
                    </td>
                    <td className="p-3.5">
                      {order.items.reduce((acc, i) => acc + i.quantity, 0)} un.
                    </td>
                    <td className="p-3.5 font-bold">{formatBRL(order.total)}</td>
                    <td className="p-3.5">
                      <select
                        id={`order-status-${order.id}`}
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(order.id, e.target.value as Order['status'])
                        }
                        aria-label={`Atualizar status do pedido ${order.id}`}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-lg border-0 cursor-pointer ${
                          statusBadges[order.status].class
                        }`}
                      >
                        <option value="pending">Pendente</option>
                        <option value="confirmed">Confirmado</option>
                        <option value="shipped">Enviado</option>
                        <option value="delivered">Entregue</option>
                        <option value="cancelled">Cancelado</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
