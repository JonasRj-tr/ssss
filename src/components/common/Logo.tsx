import React, { useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'hero' | 'splash';
  showText?: boolean;
  className?: string;
  variant?: 'horizontal' | 'vertical' | 'emblem-only';
  animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
  variant = 'horizontal',
  animated = false
}) => {
  const [imgError, setImgError] = useState(false);

  // Dimensions for emblem
  const emblemSizes = {
    sm: 'w-8 h-8 sm:w-9 sm:h-9',
    md: 'w-11 h-11 sm:w-12 sm:h-12',
    lg: 'w-14 h-14 sm:w-16 sm:h-16',
    xl: 'w-20 h-20 sm:w-24 sm:h-24',
    '2xl': 'w-28 h-28 sm:w-32 sm:h-32',
    hero: 'w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52',
    splash: 'w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 lg:w-80 lg:h-80'
  };

  const titleSizes = {
    sm: 'text-xs sm:text-sm tracking-[0.14em]',
    md: 'text-sm sm:text-base tracking-[0.16em]',
    lg: 'text-base sm:text-lg tracking-[0.18em]',
    xl: 'text-xl sm:text-2xl tracking-[0.20em]',
    '2xl': 'text-2xl sm:text-3xl tracking-[0.22em]',
    hero: 'text-3xl sm:text-4xl md:text-5xl tracking-[0.22em]',
    splash: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0.24em]'
  };

  const subtitleSizes = {
    sm: 'text-[7.5px] sm:text-[8.5px] tracking-[0.25em]',
    md: 'text-[9px] sm:text-[10px] tracking-[0.3em]',
    lg: 'text-[10px] sm:text-[11.5px] tracking-[0.35em]',
    xl: 'text-[12px] sm:text-[13.5px] tracking-[0.4em]',
    '2xl': 'text-[13px] sm:text-[15px] tracking-[0.45em]',
    hero: 'text-[14px] sm:text-[16px] md:text-[18px] tracking-[0.5em]',
    splash: 'text-[15px] sm:text-[18px] md:text-[20px] tracking-[0.55em]'
  };

  const headerSmallSizes = {
    sm: 'text-[7px] sm:text-[8px] tracking-[0.2em]',
    md: 'text-[8px] sm:text-[9px] tracking-[0.25em]',
    lg: 'text-[9px] sm:text-[10.5px] tracking-[0.3em]',
    xl: 'text-[10px] sm:text-[12px] tracking-[0.35em]',
    '2xl': 'text-[12px] sm:text-[14px] tracking-[0.4em]',
    hero: 'text-[13px] sm:text-[15px] md:text-[17px] tracking-[0.45em]',
    splash: 'text-[14px] sm:text-[16px] md:text-[18px] tracking-[0.5em]'
  };

  return (
    <div
      className={`relative inline-flex ${
        variant === 'vertical'
          ? 'flex-col items-center text-center'
          : 'flex-row items-center gap-2.5 sm:gap-3.5'
      } select-none ${className}`}
    >
      {/* Official Arte e Torno Wooden Emblem */}
      <div
        className={`relative ${emblemSizes[size]} flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
          animated ? 'hover:scale-105' : ''
        }`}
      >
        {!imgError ? (
          <img
            src="/logo.png"
            alt="Arte e Torno Artesanatos Marcos Jesus"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain drop-shadow-md"
          />
        ) : (
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#8C6228] via-[#5C3D1E] to-[#3A220F] flex items-center justify-center border-2 border-[#D4AF37] shadow-lg text-[#F2D898] font-serif font-bold text-center p-1">
            <span className="text-xs tracking-widest">MJ</span>
          </div>
        )}
      </div>

      {/* Brand Name Typography */}
      {showText && variant !== 'emblem-only' && (
        <div
          className={`flex flex-col ${
            variant === 'vertical' ? 'items-center mt-2.5 sm:mt-3.5' : 'items-start min-w-0'
          }`}
        >
          {/* Header Line: ATELIÊ DE ARTESANATO */}
          <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5">
            <span className="h-[1px] w-3 sm:w-5 bg-gradient-to-r from-transparent to-[#C4A574]" />
            <span
              className={`font-serif font-semibold text-[#8C6228] tracking-[0.2em] sm:tracking-[0.25em] uppercase ${headerSmallSizes[size]} whitespace-nowrap`}
            >
              Ateliê & Torno
            </span>
            <span className="h-[1px] w-3 sm:w-5 bg-gradient-to-l from-transparent to-[#C4A574]" />
          </div>

          {/* Main Title: ARTE E TORNO */}
          <h1
            className={`font-serif font-bold tracking-[0.14em] sm:tracking-[0.18em] bg-gradient-to-r from-[#5C3D1E] via-[#8C6228] to-[#4A2F17] bg-clip-text text-transparent leading-none my-0.5 ${titleSizes[size]} whitespace-nowrap`}
          >
            ARTE E TORNO
          </h1>

          {/* Subtitle: ARTESANATOS MARCOS JESUS */}
          <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5">
            <span className="h-[1px] w-2 sm:w-3 bg-[#C4A574]/60" />
            <span
              className={`font-sans font-semibold text-[#7A5C3A] uppercase ${subtitleSizes[size]} whitespace-nowrap`}
            >
              Artesanatos Marcos Jesus
            </span>
            <span className="h-[1px] w-2 sm:w-3 bg-[#C4A574]/60" />
          </div>
        </div>
      )}
    </div>
  );
};
