import React, { useState, useMemo } from 'react';
import { Sparkles, SlidersHorizontal, Search, ArrowUpDown, PackageOpen } from 'lucide-react';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  categories: string[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  categories,
  searchQuery,
  onSearchChange,
  onOpenDetails,
  onAddToCart
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.active)
      .filter((p) => {
        if (selectedCategory === 'Todos') return true;
        return p.category === selectedCategory;
      })
      .filter((p) => {
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          (p.materials && p.materials.toLowerCase().includes(query))
        );
      })
      .filter((p) => {
        if (!onlyInStock) return true;
        return p.stock > 0;
      })
      .sort((a, b) => {
        if (sortBy === 'featured') {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        }
        if (sortBy === 'price-asc') {
          const priceA = a.promoPrice || a.price;
          const priceB = b.promoPrice || b.price;
          return priceA - priceB;
        }
        if (sortBy === 'price-desc') {
          const priceA = a.promoPrice || a.price;
          const priceB = b.promoPrice || b.price;
          return priceB - priceA;
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return 0;
      });
  }, [products, selectedCategory, searchQuery, onlyInStock, sortBy]);

  return (
    <section id="vitrine" className="py-16 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-[#E8D9C5]/60 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C4A574] mb-1">
              <Sparkles className="w-4 h-4 text-[#C4A574]" />
              Vitrine Artesanal
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#7A5C3A]">
              Nossas Criações Feitas à Mão
            </h2>
            <p className="text-xs sm:text-sm text-[#4A3C2A]/70 mt-1">
              {filteredProducts.length} peças encontradas
            </p>
          </div>

          {/* Controls: Search, Sort & Stock Filter */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="search-input-vitrine"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar artesanato..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            {/* Sort Select */}
            <div className="relative">
              <select
                id="select-sort-products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Ordenar produtos"
                className="pl-3 pr-8 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A] cursor-pointer appearance-none"
              >
                <option value="featured">Destaques Primeiro</option>
                <option value="price-asc">Menor Preço</option>
                <option value="price-desc">Maior Preço</option>
                <option value="name">Nome (A - Z)</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-[#7A5C3A]/60 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* In stock toggle */}
            <button
              id="btn-toggle-stock-filter"
              onClick={() => setOnlyInStock(!onlyInStock)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                onlyInStock
                  ? 'bg-[#7A5C3A] text-white border-[#7A5C3A]'
                  : 'bg-white text-[#4A3C2A] border-[#E8D9C5] hover:border-[#C4A574]'
              }`}
            >
              Em Estoque
            </button>
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`filter-category-${cat}`}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#7A5C3A] text-white shadow-xs font-semibold'
                    : 'bg-[#F9F5F0] text-[#4A3C2A] hover:bg-[#E8D9C5]/50 border border-[#E8D9C5]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={onOpenDetails}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 px-4 bg-[#F9F5F0] rounded-3xl border border-[#E8D9C5]/80 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#E8D9C5]/60 text-[#7A5C3A] flex items-center justify-center mx-auto mb-4">
              <PackageOpen className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#7A5C3A]">
              Nenhum artesanato encontrado
            </h3>
            <p className="text-xs text-[#4A3C2A]/70 mt-1 max-w-xs mx-auto">
              Tente selecionar outra categoria ou limpe o termo de busca para visualizar todas as nossas criações.
            </p>
            <button
              id="btn-reset-filters"
              onClick={() => {
                onSelectCategory('Todos');
                onSearchChange('');
                setOnlyInStock(false);
              }}
              className="mt-5 px-5 py-2 rounded-xl text-xs font-semibold bg-[#7A5C3A] text-white hover:bg-[#5E4427] transition-colors"
            >
              Ver Todas as Peças
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
