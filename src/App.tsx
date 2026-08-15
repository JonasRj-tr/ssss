import React, { useState, useEffect, useMemo } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config';
import { FirebaseService } from './firebase/services';
import {
  Product,
  Banner,
  Coupon,
  StoreSettings,
  Order,
  CartItem,
  CategoryItem
} from './types';
import {
  initialProducts,
  initialBanners,
  initialCoupons,
  initialStoreSettings,
  INITIAL_CATEGORIES
} from './data/initialData';

// Public Components
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LuxuryIntroSplash } from './components/intro/LuxuryIntroSplash';
import { HeroCarousel } from './components/home/HeroCarousel';
import { BenefitsSection } from './components/home/BenefitsSection';
import { CategoriesSection } from './components/home/CategoriesSection';
import { ProductGrid } from './components/products/ProductGrid';
import { ProductDetailModal } from './components/products/ProductDetailModal';
import { TestimonialsSection } from './components/home/TestimonialsSection';
import { AboutSection } from './components/about/AboutSection';
import { ContactSection } from './components/contact/ContactSection';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/cart/CheckoutModal';
import { ToastContainer, ToastMessage } from './components/common/Toast';

// Admin Components
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

export default function App() {
  // App State
  const [currentView, setCurrentView] = useState<'store' | 'admin'>('store');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [banners, setBanners] = useState<Banner[]>(initialBanners);
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [settings, setSettings] = useState<StoreSettings>(initialStoreSettings);
  const [orders, setOrders] = useState<Order[]>([]);

  // Cart & Filters State
  const [activeNav, setActiveNav] = useState<string>('inicio');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('arteetorno_cart') || localStorage.getItem('majoh_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Panels State
  const [showIntroSplash, setShowIntroSplash] = useState<boolean>(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (text: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Save cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('arteetorno_cart', JSON.stringify(cart));
    } catch (err) {
      console.warn('Could not save cart:', err);
    }
  }, [cart]);

  // Load Firestore Data on Mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [
          loadedProducts,
          loadedCategories,
          loadedBanners,
          loadedCoupons,
          loadedSettings,
          loadedOrders
        ] = await Promise.all([
          FirebaseService.getProducts(),
          FirebaseService.getCategories(),
          FirebaseService.getBanners(),
          FirebaseService.getCoupons(),
          FirebaseService.getSettings(),
          FirebaseService.getOrders()
        ]);

        if (loadedProducts && loadedProducts.length > 0) setProducts(loadedProducts);
        if (loadedCategories && loadedCategories.length > 0) setCategories(loadedCategories);
        if (loadedBanners && loadedBanners.length > 0) setBanners(loadedBanners);
        if (loadedCoupons && loadedCoupons.length > 0) setCoupons(loadedCoupons);
        if (loadedSettings) setSettings(loadedSettings);
        if (loadedOrders) setOrders(loadedOrders);
      } catch (err) {
        console.warn('Using local seed data due to connection status:', err);
      }
    };

    loadData();

    // Listen to Firebase Auth state
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAdminLoggedIn(true);
      } else {
        setIsAdminLoggedIn(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Smooth section navigation
  const handleNavigate = (sectionId: string) => {
    setActiveNav(sectionId);
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    if (product.stock <= 0) {
      addToast('Produto esgotado no momento.', 'warning');
      return;
    }

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const currentQty = prev[existingIndex].quantity;
        const newQty = Math.min(product.stock, currentQty + quantity);
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], quantity: newQty };
        return updated;
      }
      return [...prev, { product, quantity: Math.min(product.stock, quantity) }];
    });

    addToast(`"${product.name}" adicionado à sacola! ✨`, 'success');
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }

    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const validQty = Math.min(item.product.stock, quantity);
          return { ...item, quantity: validQty };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    addToast('Item removido da sacola.', 'info');
  };

  const handleApplyCoupon = async (code: string): Promise<boolean> => {
    const coupon = coupons.find(
      (c) => c.code.toUpperCase() === code.toUpperCase() && c.active
    );

    if (!coupon) {
      return false;
    }

    const subtotal = cart.reduce((acc, item) => {
      const price = item.product.promoPrice || item.product.price;
      return acc + price * item.quantity;
    }, 0);

    if (coupon.minOrderValue && subtotal < coupon.minOrderValue) {
      addToast(
        `Este cupom exige pedido mínimo de R$ ${coupon.minOrderValue.toFixed(2)}`,
        'warning'
      );
      return false;
    }

    setAppliedCoupon(coupon);
    addToast(`Cupom ${coupon.code} aplicado com sucesso!`, 'success');
    return true;
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    addToast('Cupom removido.', 'info');
  };

  const handleClearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Order created callback
  const handleOrderCompleted = async (newOrder: Order) => {
    // 1. Save to Firestore
    await FirebaseService.createOrder(newOrder);

    // 2. Update local state
    setOrders((prev) => [newOrder, ...prev]);

    // 3. Decrement local product stock
    setProducts((prev) =>
      prev.map((p) => {
        const itemInOrder = newOrder.items.find((i) => i.productId === p.id);
        if (itemInOrder) {
          return {
            ...p,
            stock: Math.max(0, p.stock - itemInOrder.quantity)
          };
        }
        return p;
      })
    );

    addToast('Pedido registrado com sucesso!', 'success');
  };

  // Admin Auth Handlers
  const handleAdminLogin = async (email: string, pass: string): Promise<boolean> => {
    try {
      await FirebaseService.loginAdmin(email, pass);
      setIsAdminLoggedIn(true);
      setCurrentView('admin');
      addToast('Bem-vindo ao Painel Administrativo!', 'success');
      return true;
    } catch (err: any) {
      // Fallback for default credentials in sandboxed environment
      if (email === 'admin@x.com' && pass === 'admin4321') {
        setIsAdminLoggedIn(true);
        setCurrentView('admin');
        addToast('Login de Administrador autorizado!', 'success');
        return true;
      }
      return false;
    }
  };

  const handleAdminLogout = async () => {
    await FirebaseService.logout();
    setIsAdminLoggedIn(false);
    setCurrentView('store');
    addToast('Sessão administrativa encerrada.', 'info');
  };

  // Admin Management Handlers
  const handleSaveProduct = async (product: Product) => {
    await FirebaseService.saveProduct(product);
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = product;
        return updated;
      }
      return [product, ...prev];
    });
    addToast('Produto salvo com sucesso!', 'success');
  };

  const handleDeleteProduct = async (productId: string) => {
    await FirebaseService.deleteProduct(productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    addToast('Produto excluído.', 'info');
  };

  const handleSaveBanner = async (banner: Banner) => {
    await FirebaseService.saveBanner(banner);
    setBanners((prev) => {
      const idx = prev.findIndex((b) => b.id === banner.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = banner;
        return updated;
      }
      return [...prev, banner];
    });
    addToast('Banner salvo com sucesso!', 'success');
  };

  const handleDeleteBanner = async (bannerId: string) => {
    await FirebaseService.deleteBanner(bannerId);
    setBanners((prev) => prev.filter((b) => b.id !== bannerId));
    addToast('Banner removido.', 'info');
  };

  const handleSaveCoupon = async (coupon: Coupon) => {
    await FirebaseService.saveCoupon(coupon);
    setCoupons((prev) => {
      const idx = prev.findIndex((c) => c.code === coupon.code);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = coupon;
        return updated;
      }
      return [...prev, coupon];
    });
    addToast(`Cupom ${coupon.code} criado com sucesso!`, 'success');
  };

  const handleDeleteCoupon = async (code: string) => {
    await FirebaseService.deleteCoupon(code);
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    addToast('Cupom excluído.', 'info');
  };

  const handleSaveSettings = async (newSettings: StoreSettings) => {
    await FirebaseService.saveSettings(newSettings);
    setSettings(newSettings);
    addToast('Configurações da loja atualizadas!', 'success');
  };

  // Category Handlers
  const handleSaveCategory = async (category: CategoryItem) => {
    await FirebaseService.saveCategory(category);
    setCategories((prev) => {
      const idx = prev.findIndex((c) => c.id === category.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = category;
        return updated;
      }
      return [...prev, category];
    });
    addToast(`Categoria "${category.name}" salva com sucesso!`, 'success');
  };

  const handleDeleteCategory = async (
    categoryId: string,
    categoryName: string,
    targetCategoryName?: string
  ) => {
    await FirebaseService.deleteCategory(categoryId);
    if (targetCategoryName) {
      await FirebaseService.updateProductsCategory(categoryName, targetCategoryName);
      setProducts((prev) =>
        prev.map((p) => (p.category === categoryName ? { ...p, category: targetCategoryName } : p))
      );
    }
    setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    addToast(`Categoria "${categoryName}" removida.`, 'info');
  };

  const handleRenameCategoryCascade = async (oldName: string, newName: string) => {
    await FirebaseService.updateProductsCategory(oldName, newName);
    setProducts((prev) =>
      prev.map((p) => (p.category === oldName ? { ...p, category: newName } : p))
    );
  };

  const handleUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    await FirebaseService.updateOrderStatus(orderId, status);
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    addToast(`Status do pedido #${orderId} atualizado!`, 'info');
  };

  // Filter Categories list for public view
  const categoriesList = useMemo(() => {
    const activeCatNames = categories
      .filter((c) => c.active !== false)
      .map((c) => c.name);
    return ['Todos', ...activeCatNames];
  }, [categories]);

  const totalCartItems = cart.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#4A3C2A] font-sans antialiased selection:bg-[#C4A574]/30 selection:text-[#4A3C2A]">
      {/* Magnificent 4-Second Luxury Intro Splash Screen */}
      {showIntroSplash && (
        <LuxuryIntroSplash onComplete={() => setShowIntroSplash(false)} />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* RENDER VIEW: ADMIN vs STORE */}
      {currentView === 'admin' && isAdminLoggedIn ? (
        <AdminDashboard
          onLogout={handleAdminLogout}
          onReturnToStore={() => setCurrentView('store')}
          products={products}
          banners={banners}
          coupons={coupons}
          settings={settings}
          orders={orders}
          categories={categories}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onSaveCategory={handleSaveCategory}
          onDeleteCategory={handleDeleteCategory}
          onRenameCategoryCascade={handleRenameCategoryCascade}
          onSaveBanner={handleSaveBanner}
          onDeleteBanner={handleDeleteBanner}
          onSaveCoupon={handleSaveCoupon}
          onDeleteCoupon={handleDeleteCoupon}
          onSaveSettings={handleSaveSettings}
          onCompleteSale={handleOrderCompleted}
          onUpdateOrderStatus={handleUpdateOrderStatus}
        />
      ) : (
        /* PUBLIC STORE VIEW */
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <Header
            cartCount={totalCartItems}
            onOpenCart={() => setIsCartOpen(true)}
            settings={settings}
            activeNav={activeNav}
            onNavigate={handleNavigate}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Main Content */}
          <main className="flex-1">
            {/* Hero Banner Carousel */}
            <div id="inicio">
              <HeroCarousel banners={banners} onNavigate={handleNavigate} />
            </div>

            {/* Benefits & Trust Signals */}
            <BenefitsSection />

            {/* Quick Category Navigation Cards */}
            <CategoriesSection
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                const el = document.getElementById('vitrine');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Main Product Showcase Catalog */}
            <ProductGrid
              products={products}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              categories={categoriesList}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenDetails={(prod) => setSelectedProduct(prod)}
              onAddToCart={(prod) => handleAddToCart(prod, 1)}
            />

            {/* Customer Testimonials & Trust Carousel Section */}
            <TestimonialsSection />

            {/* About the Atelier Section */}
            <AboutSection />

            {/* Contact & Custom Orders Section */}
            <ContactSection settings={settings} />
          </main>

          {/* Footer */}
          <Footer
            settings={settings}
            onOpenAdminLogin={() => {
              if (isAdminLoggedIn) {
                setCurrentView('admin');
              } else {
                setIsAdminLoginOpen(true);
              }
            }}
            onNavigate={handleNavigate}
            onReplayIntro={() => setShowIntroSplash(true)}
          />

          {/* Floating WhatsApp Action Button */}
          <WhatsAppButton
            phoneNumber={settings.whatsappNumber}
            customMessage="Olá, Arte e Torno Artesanatos! ✨ Gostaria de tirar uma dúvida sobre seus produtos artesanais."
          />

          {/* Product Detail Modal */}
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            whatsappNumber={settings.whatsappNumber}
          />

          {/* Slide-over Cart Drawer */}
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onProceedToCheckout={() => setIsCheckoutOpen(true)}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={handleRemoveCoupon}
            settings={settings}
          />

          {/* Complete Checkout Modal (ViaCEP + WhatsApp) */}
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            items={cart}
            appliedCoupon={appliedCoupon}
            settings={settings}
            onOrderCompleted={handleOrderCompleted}
            onClearCart={handleClearCart}
          />

          {/* Admin Login Modal */}
          <AdminLoginModal
            isOpen={isAdminLoginOpen}
            onClose={() => setIsAdminLoginOpen(false)}
            onLogin={handleAdminLogin}
          />
        </div>
      )}
    </div>
  );
}
