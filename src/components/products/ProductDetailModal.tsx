import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, Sparkles, ChevronLeft, ChevronRight, CheckCircle2, Package, Ruler, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  whatsappNumber?: string;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  whatsappNumber = '5566984103362'
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const images =
    product.images && product.images.length > 0
      ? product.images
      : ['https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'];

  const hasDiscount = product.promoPrice && product.promoPrice < product.price;
  const activePrice = product.promoPrice || product.price;
  const isOutOfStock = product.stock <= 0;

  const formatBRL = (val: number) => {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
  };

  const cleanWaNumber = whatsappNumber.replace(/\D/g, '');
  const directWhatsAppUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    `Olá, Arte e Torno Artesanatos! ✨ Tenho interesse na peça *"${product.name}"* (Valor: ${formatBRL(
      activePrice
    )}). Gostaria de mais informações!`
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#FDFBF7] rounded-3xl shadow-2xl border border-[#E8D9C5] overflow-hidden my-8"
        >
          {/* Close button */}
          <button
            id="btn-close-product-detail"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#7A5C3A] flex items-center justify-center shadow-md transition-all duration-200"
            aria-label="Fechar detalhes"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Gallery Column */}
            <div className="p-6 bg-[#F9F5F0] flex flex-col justify-between">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white shadow-xs mb-4">
                <img
                  src={images[selectedImageIndex]}
                  alt={`${product.name} - imagem ${selectedImageIndex + 1}`}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />

                {images.length > 1 && (
                  <>
                    <button
                      id="btn-prev-image-modal"
                      onClick={handlePrevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#7A5C3A] flex items-center justify-center shadow-md transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      id="btn-next-image-modal"
                      onClick={handleNextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#7A5C3A] flex items-center justify-center shadow-md transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {product.featured && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#7A5C3A] text-white shadow-xs flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#C4A574]" />
                    Destaque
                  </span>
                )}
              </div>

              {/* Thumbnails list */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      id={`thumbnail-img-${idx}`}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        selectedImageIndex === idx
                          ? 'border-[#7A5C3A] ring-2 ring-[#C4A574]/40 scale-105'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Miniatura ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info & Actions Column */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C4A574]">
                  {product.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#7A5C3A] mt-1 leading-tight">
                  {product.name}
                </h2>

                {/* Price Display */}
                <div className="mt-4 flex items-baseline gap-3">
                  {hasDiscount ? (
                    <>
                      <span className="text-2xl sm:text-3xl font-serif font-bold text-[#7A5C3A]">
                        {formatBRL(product.promoPrice || product.price)}
                      </span>
                      <span className="text-sm text-[#4A3C2A]/50 line-through">
                        {formatBRL(product.price)}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-[#7A5C3A]">
                      {formatBRL(product.price)}
                    </span>
                  )}
                </div>

                {/* Stock status */}
                <div className="mt-3 flex items-center gap-2">
                  {isOutOfStock ? (
                    <span className="px-2.5 py-1 text-xs font-semibold bg-red-100 text-red-700 rounded-md">
                      Produto Esgotado no momento
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {product.stock} unidades disponíveis no ateliê
                    </span>
                  )}
                </div>

                {/* Description */}
                <div className="mt-5 text-sm text-[#4A3C2A]/85 leading-relaxed">
                  <p>{product.description}</p>
                </div>

                {/* Craft details specs */}
                <div className="mt-6 pt-5 border-t border-[#E8D9C5]/80 space-y-2.5 text-xs text-[#4A3C2A]/80">
                  {product.materials && (
                    <div className="flex items-start gap-2">
                      <Layers className="w-4 h-4 text-[#C4A574] flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#7A5C3A]">Materiais:</strong> {product.materials}
                      </span>
                    </div>
                  )}
                  {product.dimensions && (
                    <div className="flex items-start gap-2">
                      <Ruler className="w-4 h-4 text-[#C4A574] flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#7A5C3A]">Dimensões:</strong> {product.dimensions}
                      </span>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <Package className="w-4 h-4 text-[#C4A574] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#7A5C3A]">Embalagem:</strong> Acompanha embalagem delicada especial para presente.
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-[#E8D9C5]">
                {!isOutOfStock && (
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-semibold text-[#4A3C2A]">Quantidade:</span>
                    <div className="flex items-center border border-[#C4A574]/60 rounded-xl bg-white overflow-hidden">
                      <button
                        id="btn-qty-decrement-modal"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-3 py-1.5 text-sm font-bold text-[#7A5C3A] hover:bg-[#F9F5F0] transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-1.5 text-sm font-semibold text-[#4A3C2A]">
                        {quantity}
                      </span>
                      <button
                        id="btn-qty-increment-modal"
                        onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                        className="px-3 py-1.5 text-sm font-bold text-[#7A5C3A] hover:bg-[#F9F5F0] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    id="btn-add-to-cart-modal"
                    disabled={isOutOfStock}
                    onClick={() => {
                      onAddToCart(product, quantity);
                      onClose();
                    }}
                    className={`flex-1 py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all duration-200 ${
                      isOutOfStock
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-[#7A5C3A] text-white hover:bg-[#5E4427] hover:shadow-lg active:scale-98'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {isOutOfStock ? 'Indisponível' : 'Adicionar à Sacola'}
                  </button>

                  <a
                    id="btn-direct-whatsapp-modal"
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-xl font-semibold text-sm bg-[#C4A574] text-[#4A3C2A] hover:bg-[#b09160] hover:text-white flex items-center justify-center gap-2 transition-all duration-200 shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Comprar no WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
