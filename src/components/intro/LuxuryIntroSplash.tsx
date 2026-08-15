import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Logo } from '../common/Logo';

interface LuxuryIntroSplashProps {
  onComplete: () => void;
}

export const LuxuryIntroSplash: React.FC<LuxuryIntroSplashProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isClosing, setIsClosing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Total duration: 4 seconds (4000ms)
  const TOTAL_DURATION_MS = 4000;

  useEffect(() => {
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / TOTAL_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed >= TOTAL_DURATION_MS) {
        clearInterval(timer);
        handleFinish();
      }
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const handleFinish = () => {
    setIsClosing(true);
    setTimeout(() => {
      onComplete();
    }, 700);
  };

  // Luxury Stardust & Gold Flakes Animation on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate 60 gold shimmer particles
    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3 + 1,
      speedY: -(Math.random() * 0.8 + 0.3),
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.8 + 0.2,
      pulseSpeed: Math.random() * 0.04 + 0.02,
      hue: Math.random() > 0.4 ? '#F2D898' : '#D4AF37'
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(Date.now() * p.pulseSpeed) * 0.02;
        if (p.opacity < 0.1) p.opacity = 0.1;
        if (p.opacity > 0.95) p.opacity = 0.95;

        // Reset if off-screen
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isClosing && (
        <motion.div
          id="luxury-intro-splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(6px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#FBF2E9] text-[#261207] overflow-hidden select-none"
        >
          {/* Subtle Ambient Radial Lighting & Vignette for light background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/80 via-[#FBF2E9]/90 to-[#E7C7A9] pointer-events-none" />

          {/* Stardust Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-0 opacity-40 mix-blend-darken"
          />

          {/* Concentric Expanding Wood-tone Rings / Radiant Waves */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{
                scale: [0.7, 1.4, 1.8],
                opacity: [0, 0.2, 0]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: 'easeOut'
              }}
              className="w-96 h-96 sm:w-[480px] sm:h-[480px] rounded-full border border-[#AC7242]/25 blur-xs"
            />
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{
                scale: [0.5, 1.2, 1.6],
                opacity: [0, 0.3, 0]
              }}
              transition={{
                duration: 3.5,
                delay: 0.8,
                repeat: Infinity,
                ease: 'easeOut'
              }}
              className="w-80 h-80 sm:w-[400px] sm:h-[400px] rounded-full border border-[#AC7242]/20 blur-xs"
            />
            <div className="w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] rounded-full bg-radial from-[#AC7242]/10 to-transparent blur-3xl pointer-events-none" />
          </div>

          {/* Top Bar: Skip Entrance Button */}
          <header className="relative z-10 w-full max-w-6xl px-6 pt-6 sm:pt-8 flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#5A341B] font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#AC7242] animate-pulse" />
              <span>Arte e Torno Artesanatos</span>
            </motion.div>
            <motion.button
              id="btn-skip-intro"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              onClick={handleFinish}
              className="group flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#AC7242]/40 bg-white/70 backdrop-blur-md text-xs font-semibold text-[#5A341B] hover:bg-[#5A341B] hover:text-white hover:border-[#5A341B] transition-all duration-300 shadow-sm"
            >
              <span>Entrar no Ateliê</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          </header>

          {/* Centerpiece: Magnificent Luxury Golden Big Logo */}
          <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-3xl my-auto">
            {/* Shimmer Light Beam over the big logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center"
            >
              {/* Grand Emblem with Shimmer Glow */}
              <div className="relative group">
                <motion.div
                  initial={{ rotate: -8, scale: 0.85 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 1.3, ease: 'easeOut' }}
                >
                  <Logo
                    size="splash"
                    variant="vertical"
                    showText={false}
                    className="drop-shadow-[0_12px_30px_rgba(90,52,27,0.25)]"
                  />
                </motion.div>
                {/* Animated Shimmer sweep light */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-full">
                  <motion.div
                    animate={{ x: ['-120%', '220%'] }}
                    transition={{
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      duration: 1.5,
                      ease: 'easeInOut'
                    }}
                    className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-25deg] blur-xs mix-blend-overlay"
                  />
                </div>
              </div>

              {/* Brand Name Typography Reveal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.9 }}
                className="mt-6 sm:mt-8 space-y-2"
              >
                {/* ATELIÊ & TORNO Line with Dividers */}
                <div className="flex items-center justify-center gap-3">
                  <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#AC7242]" />
                  <span className="font-serif text-xs sm:text-sm md:text-base font-semibold tracking-[0.4em] text-[#5A341B] uppercase">
                    Ateliê & Torno
                  </span>
                  <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#AC7242]" />
                </div>

                {/* ARTE E TORNO Main Heading */}
                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[0.18em] bg-gradient-to-r from-[#261207] via-[#5A341B] to-[#AC7242] bg-clip-text text-transparent drop-shadow-sm">
                  ARTE E TORNO
                </h1>

                {/* ARTESANATOS MARCOS JESUS Sub-heading */}
                <div className="flex items-center justify-center gap-3 pt-1">
                  <span className="h-[1px] w-6 sm:w-10 bg-[#AC7242]/50" />
                  <span className="font-sans text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.35em] text-[#5A341B] uppercase">
                    Artesanatos Marcos Jesus
                  </span>
                  <span className="h-[1px] w-6 sm:w-10 bg-[#AC7242]/50" />
                </div>

                {/* Affective Artisanal Slogan */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.8 }}
                  className="text-xs sm:text-sm text-[#5A341B]/80 font-serif italic tracking-wider pt-3 max-w-md mx-auto"
                >
                  Peças exclusivas torneadas e feitas à mão com amor, carinho e afeto.
                </motion.p>
              </motion.div>
            </motion.div>
          </main>

          {/* Bottom Bar: 4-Second Progress Bar */}
          <footer className="relative z-10 w-full max-w-md px-6 pb-8 sm:pb-10 flex flex-col items-center gap-2.5">
            <div className="w-full h-1 bg-white/60 rounded-full overflow-hidden border border-[#AC7242]/30 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-[#5A341B] via-[#AC7242] to-[#5A341B] rounded-full shadow-sm"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between w-full text-[10px] sm:text-[11px] text-[#5A341B] tracking-widest uppercase font-medium">
              <span>Carregando Ateliê</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
