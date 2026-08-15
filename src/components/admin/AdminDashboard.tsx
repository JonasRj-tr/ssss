import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Image as ImageIcon,
  Share2,
  ShoppingBag,
  Tag,
  Settings,
  LogOut,
  ExternalLink,
  Store,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Layers
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { OverviewTab } from './tabs/OverviewTab';
import { ProductsTab } from './tabs/ProductsTab';
import { CategoriesTab } from './tabs/CategoriesTab';
import { BannersTab } from './tabs/BannersTab';
import { SocialTab } from './tabs/SocialTab';
import { PosTab } from './tabs/PosTab';
import { CouponsTab } from './tabs/CouponsTab';
import { SettingsTab } from './tabs/SettingsTab';
import { Product, Banner, Coupon, StoreSettings, Order, CategoryItem } from '../../types';

interface AdminDashboardProps {
  onLogout: () => void;
  onReturnToStore: () => void;
  products: Product[];
  banners: Banner[];
  coupons: Coupon[];
  settings: StoreSettings;
  orders: Order[];
  categories: CategoryItem[];
  onSaveProduct: (product: Product) => Promise<void>;
  onDeleteProduct: (productId: string) => Promise<void>;
  onSaveCategory: (category: CategoryItem) => Promise<void>;
  onDeleteCategory: (categoryId: string, categoryName: string, targetCategoryName?: string) => Promise<void>;
  onRenameCategoryCascade: (oldName: string, newName: string) => Promise<void>;
  onSaveBanner: (banner: Banner) => Promise<void>;
  onDeleteBanner: (bannerId: string) => Promise<void>;
  onSaveCoupon: (coupon: Coupon) => Promise<void>;
  onDeleteCoupon: (code: string) => Promise<void>;
  onSaveSettings: (settings: StoreSettings) => Promise<void>;
  onCompleteSale: (order: Order) => Promise<void>;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onLogout,
  onReturnToStore,
  products,
  banners,
  coupons,
  settings,
  orders,
  categories,
  onSaveProduct,
  onDeleteProduct,
  onSaveCategory,
  onDeleteCategory,
  onRenameCategoryCascade,
  onSaveBanner,
  onDeleteBanner,
  onSaveCoupon,
  onDeleteCoupon,
  onSaveSettings,
  onCompleteSale,
  onUpdateOrderStatus
}) => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const categoryNames = categories.map((c) => c.name);

  const navItems = [
    { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'products', label: 'Produtos & Estoque', icon: Package, badge: products.length },
    { id: 'categories', label: 'Categorias da Vitrine', icon: Layers, badge: categories.length },
    { id: 'pos', label: 'PDV / Venda Balcão', icon: ShoppingBag, highlight: true },
    { id: 'banners', label: 'Banners Rotativos', icon: ImageIcon, badge: banners.length },
    { id: 'coupons', label: 'Cupons de Desconto', icon: Tag, badge: coupons.length },
    { id: 'social', label: 'Redes Sociais & Contato', icon: Share2 },
    { id: 'settings', label: 'Configurações Gerais', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#F9F5F0] flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-[#FDFBF7] border-r border-[#E8D9C5] flex flex-col justify-between p-5 md:min-h-screen">
        <div className="space-y-6">
          {/* Brand Logo & Admin Badge */}
          <div className="border-b border-[#E8D9C5] pb-5 flex flex-col items-start gap-2">
            <Logo size="sm" variant="horizontal" />
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#7A5C3A]/10 text-[#7A5C3A] text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7A5C3A]" />
              Painel de Gestão
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-admin-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#7A5C3A] text-white shadow-xs'
                      : item.highlight
                      ? 'bg-[#C4A574]/15 text-[#7A5C3A] hover:bg-[#C4A574]/30'
                      : 'text-[#4A3C2A] hover:bg-[#F9F5F0] hover:text-[#7A5C3A]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#C4A574]' : 'text-[#7A5C3A]'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#E8D9C5] text-[#7A5C3A]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions: View Store & Logout */}
        <div className="pt-6 border-t border-[#E8D9C5] space-y-2">
          <button
            id="btn-return-to-store-from-admin"
            onClick={onReturnToStore}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#7A5C3A] bg-[#F9F5F0] border border-[#E8D9C5] hover:bg-[#E8D9C5]/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Store className="w-4 h-4" />
              <span>Ver Loja Pública</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <button
            id="btn-admin-logout"
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-8 md:p-10 max-w-7xl mx-auto overflow-y-auto">
        {activeTab === 'overview' && (
          <OverviewTab
            products={products}
            orders={orders}
            onSelectTab={setActiveTab}
            onUpdateOrderStatus={onUpdateOrderStatus}
          />
        )}

        {activeTab === 'products' && (
          <ProductsTab
            products={products}
            categories={categoryNames}
            onSaveProduct={onSaveProduct}
            onDeleteProduct={onDeleteProduct}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesTab
            categories={categories}
            products={products}
            onSaveCategory={onSaveCategory}
            onDeleteCategory={onDeleteCategory}
            onRenameCategoryCascade={onRenameCategoryCascade}
          />
        )}

        {activeTab === 'pos' && (
          <PosTab
            products={products}
            onCompleteSale={onCompleteSale}
            whatsappStore={settings.whatsappNumber}
          />
        )}

        {activeTab === 'banners' && (
          <BannersTab
            banners={banners}
            onSaveBanner={onSaveBanner}
            onDeleteBanner={onDeleteBanner}
          />
        )}

        {activeTab === 'coupons' && (
          <CouponsTab
            coupons={coupons}
            onSaveCoupon={onSaveCoupon}
            onDeleteCoupon={onDeleteCoupon}
          />
        )}

        {activeTab === 'social' && (
          <SocialTab
            settings={settings}
            onSaveSettings={onSaveSettings}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            settings={settings}
            onSaveSettings={onSaveSettings}
          />
        )}
      </main>
    </div>
  );
};
