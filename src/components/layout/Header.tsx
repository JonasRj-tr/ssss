import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Instagram } from 'lucide-react';
import { Logo } from '../common/Logo';
import { StoreSettings } from '../../types';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  settings: StoreSettings;
  activeNav: string;
  onNavigate: (section: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  settings,
  activeNav,
  onNavigate,
  searchQuery,
  onSearchChange
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'vitrine', label: 'Vitrine' },
    { id: 'categorias', label: 'Categorias' },
    { id: 'depoimentos', label: 'Depoimentos' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'contato', label: 'Contato' }
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8D9C5]/60 transition-all duration-300">
      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              id="btn-mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#7A5C3A] hover:bg-[#F9F5F0] transition-colors"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo */}
          <div
            className="cursor-pointer"
            onClick={() => handleNavClick('inicio')}
          >
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium tracking-wide transition-all duration-200 relative py-2 ${
                    isActive
                      ? 'text-[#7A5C3A] font-semibold'
                      : 'text-[#4A3C2A]/80 hover:text-[#7A5C3A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C4A574] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons (Search, Social, Cart) */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Input on Desktop or Toggle */}
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center bg-[#F9F5F0] border border-[#C4A574]/40 rounded-full px-3 py-1.5">
                  <Search className="w-4 h-4 text-[#7A5C3A]/70 mr-2" />
                  <input
                    id="search-input-header"
                    type="text"
                    placeholder="Buscar artesanato..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="bg-transparent text-xs text-[#4A3C2A] focus:outline-none w-32 sm:w-48"
                    autoFocus
                  />
                  <button
                    id="btn-close-search"
                    onClick={() => {
                      setSearchOpen(false);
                      onSearchChange('');
                    }}
                    className="text-[#7A5C3A]/60 hover:text-[#7A5C3A] p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  id="btn-toggle-search"
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-full text-[#7A5C3A] hover:bg-[#F9F5F0] transition-colors"
                  aria-label="Buscar produtos"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Social Icons Desktop */}
            <div className="hidden md:flex items-center space-x-2 border-l border-[#E8D9C5] pl-4">
              {settings.instagram && (
                <a
                  id="header-social-instagram"
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-[#7A5C3A]/70 hover:text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-full transition-colors"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Cart Button with Count Badge */}
            <button
              id="btn-open-cart-header"
              onClick={onOpenCart}
              className="relative flex items-center gap-2 bg-[#7A5C3A] text-white hover:bg-[#5E4427] px-3.5 py-2 rounded-full shadow-xs hover:shadow-md transition-all duration-200"
              aria-label="Abrir carrinho de compras"
            >
              <ShoppingBag className="w-4 h-4 text-[#FDFBF7]" />
              <span className="text-xs font-semibold hidden sm:inline">Sacola</span>
              {cartCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-bold bg-[#C4A574] text-[#4A3C2A] rounded-full shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFBF7] border-b border-[#E8D9C5] px-4 pt-2 pb-6 space-y-3 shadow-lg animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-link-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeNav === item.id
                  ? 'bg-[#E8D9C5]/40 text-[#7A5C3A] font-semibold'
                  : 'text-[#4A3C2A] hover:bg-[#F9F5F0]'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="pt-4 border-t border-[#E8D9C5] flex items-center justify-around text-[#7A5C3A]">
            {settings.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
