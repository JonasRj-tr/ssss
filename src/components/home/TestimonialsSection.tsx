import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Lock, Sparkles, Award, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  productPurchased: string;
  comment: string;
  date: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Helena Vasconcelos',
    location: 'Cuiabá, MT',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    productPurchased: 'Fruteira Torneada em Madeira Nobre',
    comment: 'Recebi a fruteira e fiquei simplesmente encantada! O acabamento da madeira no torno é de uma perfeição surreal, sedoso ao toque e com o aroma natural da madeira. Chegou super bem embalada e com um recadinho carinhoso. Recomendo de olhos fechados!',
    date: 'Há 3 dias'
  },
  {
    id: '2',
    name: 'Carlos Eduardo Ramos',
    location: 'São Paulo, SP',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    productPurchased: 'Vaso Orgânico Torneado em Jatobá',
    comment: 'Comprei para decorar a mesa de centro da minha sala de estar e virou o destaque absoluto da casa. Dá para notar o amor e a técnica empregados em cada curva da peça. O atendimento pelo WhatsApp foi impecável e tiraram todas as minhas dúvidas.',
    date: 'Há 1 semana'
  },
  {
    id: '3',
    name: 'Mariana Silveira',
    location: 'Curitiba, PR',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    productPurchased: 'Conjunto de Pratos Rústicos Artesanais',
    comment: 'Peças maravilhosas, muito mais bonitas pessoalmente do que nas fotos! O envio foi rápido, com rastreamento certinho pelos Correios e tudo chegou 100% protegido e seguro. O Marcos Jesus é um verdadeiro mestre artesão.',
    date: 'Há 2 semanas'
  },
  {
    id: '4',
    name: 'Rodrigo Mendonça',
    location: 'Belo Horizonte, MG',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    productPurchased: 'Gamela e Pilão Artesanal em Madeira Maciça',
    comment: 'Qualidade excepcional. É difícil encontrar hoje em dia um trabalho em torno de madeira tão nobre e autêntico. A peça é pesada, robusta e muito elegante. Com certeza voltarei a comprar para presentear a família no fim do ano.',
    date: 'Há 3 semanas'
  },
  {
    id: '5',
    name: 'Patrícia Alencar',
    location: 'Brasília, DF',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    productPurchased: 'Centro de Mesa Marchetado Exclusivo',
    comment: 'Experiência de compra maravilhosa do início ao fim! Paguei via Pix com desconto, a confirmação foi instantânea e a entrega chegou antes do prazo previsto. O cuidado na embalagem mostra o respeito da Arte e Torno pelo cliente.',
    date: 'Há 1 mês'
  }
];

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Responsive items count to display: 1 on mobile, 2 on tablet, 3 on desktop
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying]);

  return (
    <section
      id="depoimentos"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#FDFBF7] via-[#F9F5F0] to-[#FDFBF7] border-y border-[#E8D9C5]/60 overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Trust Badges */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8D9C5]/50 border border-[#C4A574]/40 text-[#7A5C3A] text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C4A574]" />
            <span>Satisfação Comprovada</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A3C2A] tracking-tight mb-4">
            O Que Nossos Clientes Dizem
          </h2>

          <p className="text-sm sm:text-base text-[#4A3C2A]/80 leading-relaxed">
            A paixão pela arte no torno e o carinho em cada acabamento refletidos na experiência e no carinho de quem já recebeu nossas peças em casa.
          </p>

          {/* Rating Summary Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 bg-white px-5 py-2.5 rounded-full shadow-xs border border-[#E8D9C5]">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#B8860B] text-[#B8860B]" />
              ))}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-[#4A3C2A] flex items-center gap-1.5">
              <span className="font-bold text-[#7A5C3A]">4.9 de 5.0</span>
              <span className="text-[#4A3C2A]/60 font-normal">|</span>
              <span className="text-[#4A3C2A]/80">+380 clientes satisfeitos</span>
            </div>
          </div>
        </div>

        {/* Elegant Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Card Display with Motion Transition */}
          <div className="relative min-h-[300px] sm:min-h-[260px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="w-full"
              >
                <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-md border border-[#E8D9C5] relative overflow-hidden">
                  {/* Decorative Subtle Background Stamp */}
                  <div className="absolute -right-8 -bottom-8 opacity-5 pointer-events-none text-[#7A5C3A] font-serif font-bold text-9xl select-none">
                    ”
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Customer Info Column */}
                    <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left border-b md:border-b-0 md:border-r border-[#E8D9C5]/80 pb-6 md:pb-0 md:pr-6">
                      <div className="relative mb-3.5">
                        <img
                          src={TESTIMONIALS[currentIndex].avatar}
                          alt={TESTIMONIALS[currentIndex].name}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-3 border-[#C4A574]/40 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div
                          className="absolute -bottom-1 -right-1 bg-[#7A5C3A] text-white p-1 rounded-full shadow-xs"
                          title="Compra Verificada"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#F2D898]" />
                        </div>
                      </div>

                      <h4 className="font-serif font-bold text-lg text-[#4A3C2A]">
                        {TESTIMONIALS[currentIndex].name}
                      </h4>
                      <p className="text-xs text-[#4A3C2A]/70 mb-2">
                        {TESTIMONIALS[currentIndex].location}
                      </p>

                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#7A5C3A]/10 text-[#7A5C3A] text-[11px] font-medium">
                        <CheckCircle2 className="w-3 h-3 text-[#7A5C3A]" />
                        <span>Cliente Verificada</span>
                      </div>

                      <span className="text-[10px] text-[#4A3C2A]/50 mt-1.5">
                        {TESTIMONIALS[currentIndex].date}
                      </span>
                    </div>

                    {/* Review & Product Column */}
                    <div className="md:col-span-8 flex flex-col justify-between">
                      <div>
                        {/* Rating Stars & Product Tag */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <div className="flex items-center gap-1">
                            {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 sm:w-5 sm:h-5 fill-[#B8860B] text-[#B8860B]"
                              />
                            ))}
                          </div>

                          <span className="text-xs font-semibold px-3 py-1 bg-[#F9F5F0] border border-[#E8D9C5] rounded-full text-[#7A5C3A]">
                            Peça: {TESTIMONIALS[currentIndex].productPurchased}
                          </span>
                        </div>

                        {/* Testimonial Quote */}
                        <p className="text-sm sm:text-base md:text-lg text-[#4A3C2A] font-serif italic leading-relaxed">
                          "{TESTIMONIALS[currentIndex].comment}"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  id={`btn-testimonial-dot-${idx}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-8 bg-[#7A5C3A]'
                      : 'w-2.5 bg-[#E8D9C5] hover:bg-[#C4A574]'
                  }`}
                  aria-label={`Ir para depoimento ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                id="btn-testimonial-prev"
                onClick={prevSlide}
                className="w-10 h-10 rounded-full bg-white border border-[#E8D9C5] hover:border-[#7A5C3A] hover:bg-[#F9F5F0] text-[#7A5C3A] flex items-center justify-center transition-all shadow-xs"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                id="btn-testimonial-next"
                onClick={nextSlide}
                className="w-10 h-10 rounded-full bg-[#7A5C3A] hover:bg-[#5E4427] text-white flex items-center justify-center transition-all shadow-sm"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Official Security & Trust Badges Section with Google Official Logo */}
        <div className="mt-16 pt-12 border-t border-[#E8D9C5]/80">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#8C6228]">
              Garantia, Segurança & Credibilidade
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4A3C2A] mt-1">
              Certificados de Confiança e Pagamento Seguro
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Google Verified & Safe Browsing Badge */}
            <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#F8F9FA] border border-[#E8D9C5]/60 flex items-center justify-center flex-shrink-0 shadow-xs">
                {/* Official Google 4-Color 'G' Logo SVG */}
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="font-semibold text-xs text-[#1a73e8]">Google</span>
                  <span className="text-[11px] font-bold text-[#1e8e3e] bg-[#e6f4ea] px-1.5 py-0.2 rounded">
                    Site Seguro
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#4A3C2A]">
                  Google Safe Browsing
                </h4>
                <p className="text-xs text-[#4A3C2A]/75 mt-0.5">
                  Proteção e navegação 100% verificada e livre de ameaças.
                </p>
              </div>
            </div>

            {/* SSL 256-Bit Certificate */}
            <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#7A5C3A]/10 flex items-center justify-center flex-shrink-0 text-[#7A5C3A]">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-[#7A5C3A] bg-[#E8D9C5]/50 px-1.5 py-0.2 rounded">
                    SSL 256-BIT
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#4A3C2A]">
                  Criptografia Blindada
                </h4>
                <p className="text-xs text-[#4A3C2A]/75 mt-0.5">
                  Seus dados e pagamentos trafegam com total sigilo e proteção.
                </p>
              </div>
            </div>

            {/* Safe Payment Badge */}
            <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#2e7d32]/10 flex items-center justify-center flex-shrink-0 text-[#2e7d32]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-[#2e7d32] bg-[#e8f5e9] px-1.5 py-0.2 rounded">
                    Pix & Cartões
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#4A3C2A]">
                  Pagamento 100% Seguro
                </h4>
                <p className="text-xs text-[#4A3C2A]/75 mt-0.5">
                  Confirmação instantânea com proteção ao comprador.
                </p>
              </div>
            </div>

            {/* Satisfaction and Safe Delivery */}
            <div className="bg-white p-5 rounded-2xl border border-[#E8D9C5] shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#b8860b]/10 flex items-center justify-center flex-shrink-0 text-[#b8860b]">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-[#b8860b] bg-[#fff8e1] px-1.5 py-0.2 rounded">
                    Garantia Total
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#4A3C2A]">
                  Qualidade Garantida
                </h4>
                <p className="text-xs text-[#4A3C2A]/75 mt-0.5">
                  Artesanato com garantia de integridade até a sua porta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
