import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Banner } from '../../types';

interface HeroCarouselProps {
  banners: Banner[];
  onNavigate: (section: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  banners,
  onNavigate
}) => {
  const activeBanners = banners
    .filter((b) => b.active)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    if (activeBanners.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  }, [activeBanners.length]);

  const prevSlide = () => {
    if (activeBanners.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [activeBanners.length, nextSlide]);

  if (activeBanners.length === 0) {
    return null;
  }

  const currentBanner = activeBanners[currentIndex] || activeBanners[0];

  const handleCtaClick = (link?: string) => {
    if (!link) {
      onNavigate('vitrine');
      return;
    }
    if (link.startsWith('#')) {
      onNavigate(link.replace('#', ''));
    } else {
      window.open(link, '_blank');
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#F9F5F0]">
      <div className="relative h-[480px] sm:h-[540px] lg:h-[600px] w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner.id || currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            {/* Background Image with Warm Artisanal Gradient Overlay */}
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${currentBanner.imageUrl})` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-[#4A3C2A]/85 via-[#4A3C2A]/60 to-transparent" />
              <div className="absolute inset-0 bg-[#7A5C3A]/20 mix-blend-multiply" />
            </div>

            {/* Slide Content */}
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-2xl text-white space-y-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C4A574]/30 backdrop-blur-md border border-[#C4A574]/40 text-[#FDFBF7] text-xs font-semibold uppercase tracking-wider"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C4A574]" />
                  Arte e Torno Artesanatos • Feito com Amor
                </motion.div>

                <motion.h1
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FDFBF7] leading-tight tracking-tight drop-shadow-md"
                >
                  {currentBanner.title}
                </motion.h1>

                <motion.p
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-base sm:text-lg text-[#F9F5F0]/90 leading-relaxed font-light line-clamp-3"
                >
                  {currentBanner.subtitle}
                </motion.p>

                <motion.div
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="flex flex-wrap items-center gap-4 pt-2"
                >
                  <button
                    id={`hero-cta-button-${currentIndex}`}
                    onClick={() => handleCtaClick(currentBanner.ctaLink)}
                    className="px-7 py-3.5 rounded-full bg-[#C4A574] hover:bg-[#7A5C3A] text-[#4A3C2A] hover:text-white font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                  >
                    {currentBanner.ctaText || 'Explorar Coleção'}
                  </button>

                  <button
                    id="hero-secondary-button"
                    onClick={() => onNavigate('contato')}
                    className="px-6 py-3.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/40 font-medium text-sm transition-all duration-200"
                  >
                    Fazer Encomenda
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Arrows */}
        {activeBanners.length > 1 && (
          <>
            <button
              id="hero-carousel-prev"
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 z-10"
              aria-label="Slide anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              id="hero-carousel-next"
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 z-10"
              aria-label="Próximo slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Dot Indicators */}
        {activeBanners.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-10">
            {activeBanners.map((_, idx) => (
              <button
                key={idx}
                id={`hero-dot-${idx}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Ir para slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-[#C4A574]'
                    : 'w-2.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
