import React from 'react';
import { ShoppingBag, Eye, Sparkles, Check } from 'lucide-react';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetails,
  onAddToCart
}) => {
  const mainImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80';

  const hasDiscount = product.promoPrice && product.promoPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - (product.promoPrice || 0)) / product.price) * 100)
    : 0;

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  const formatBRL = (val: number) => {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white rounded-2xl border border-[#E8D9C5]/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image and Badges */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F9F5F0]">
        <img
          src={mainImage}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#7A5C3A] text-white shadow-xs">
              <Sparkles className="w-3 h-3 text-[#C4A574]" />
              Destaque
            </span>
          )}
          {hasDiscount && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-600 text-white shadow-xs">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Stock indicator badge */}
        <div className="absolute top-3 right-3 z-10">
          {isOutOfStock ? (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-red-100 text-red-700 border border-red-200">
              Esgotado
            </span>
          ) : isLowStock ? (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-amber-100 text-amber-800 border border-amber-200 animate-pulse">
              Apenas {product.stock} un.
            </span>
          ) : null}
        </div>

        {/* Hover Quick Action Buttons */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
          <button
            id={`btn-view-product-${product.id}`}
            onClick={() => onOpenDetails(product)}
            className="w-11 h-11 rounded-full bg-white text-[#7A5C3A] hover:bg-[#7A5C3A] hover:text-white flex items-center justify-center shadow-lg transition-all duration-200 transform hover:scale-110"
            title="Ver detalhes"
          >
            <Eye className="w-5 h-5" />
          </button>
          {!isOutOfStock && (
            <button
              id={`btn-quick-add-${product.id}`}
              onClick={() => onAddToCart(product)}
              className="w-11 h-11 rounded-full bg-[#C4A574] text-[#4A3C2A] hover:bg-[#7A5C3A] hover:text-white flex items-center justify-center shadow-lg transition-all duration-200 transform hover:scale-110"
              title="Adicionar à sacola"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Content Info */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-white">
        <div>
          <span className="text-[11px] font-medium tracking-wider text-[#C4A574] uppercase">
            {product.category}
          </span>
          <h3
            onClick={() => onOpenDetails(product)}
            className="font-serif text-base font-semibold text-[#4A3C2A] hover:text-[#7A5C3A] cursor-pointer mt-1 line-clamp-2 leading-snug transition-colors"
          >
            {product.name}
          </h3>
        </div>

        <div className="pt-4 mt-2 border-t border-[#F9F5F0] flex items-end justify-between">
          <div>
            {hasDiscount ? (
              <div className="flex flex-col">
                <span className="text-xs text-[#4A3C2A]/50 line-through">
                  {formatBRL(product.price)}
                </span>
                <span className="font-serif text-lg font-bold text-[#7A5C3A]">
                  {formatBRL(product.promoPrice || product.price)}
                </span>
              </div>
            ) : (
              <span className="font-serif text-lg font-bold text-[#7A5C3A]">
                {formatBRL(product.price)}
              </span>
            )}
          </div>

          <button
            id={`btn-add-to-cart-card-${product.id}`}
            disabled={isOutOfStock}
            onClick={() => onAddToCart(product)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-[#F9F5F0] text-[#7A5C3A] hover:bg-[#7A5C3A] hover:text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{isOutOfStock ? 'Esgotado' : 'Comprar'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
