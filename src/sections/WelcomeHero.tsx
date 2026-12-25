import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Sparkles, ArrowDown } from 'lucide-react';
import {
  KawaiiBow,
  KawaiiCastle,
  KawaiiCloud,
  KawaiiFlower,
  KawaiiHeart,
  KawaiiKitty,
  KawaiiSparkle,
  KawaiiStar,
} from '@/components/KawaiiIllustrations';
import { triggerConfetti } from '@/utils/confetti';
import { soundEngine } from '@/utils/sound';

interface WelcomeHeroProps {
  onEnterWonderland: () => void;
  onDiscoverStar: () => void;
  starDiscovered: boolean;
}

const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  onEnterWonderland,
  onDiscoverStar,
  starDiscovered,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const kittyWrapRef = useRef<HTMLDivElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        scale: 0.96,
        duration: 0.85,
        stagger: 0.11,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-kitty-enter', {
        y: 34,
        opacity: 0,
        scale: 0.88,
        duration: 1,
        delay: 0.18,
        ease: 'elastic.out(1, 0.72)',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleEnterClick = () => {
    soundEngine.playCelebration();
    triggerConfetti({ count: 55, originX: 0.5, originY: 0.42 });

    if (kittyWrapRef.current) {
      gsap.fromTo(
        kittyWrapRef.current,
        { y: 0, scale: 1 },
        { y: -16, scale: 1.07, duration: 0.28, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
    }
    if (titleWrapRef.current) {
      gsap.fromTo(
        titleWrapRef.current,
        { scale: 1 },
        { scale: 1.03, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
    }

    window.setTimeout(() => {
      onEnterWonderland();
    }, 260);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative mx-auto mt-4 w-full max-w-6xl px-3 pb-10 pt-2 sm:px-5 sm:pb-14"
    >
      <div className="clay-card relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#C7B6F8]/80 via-[#F8CBE4]/85 to-[#DDF2FF]/85 px-5 py-10 sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        {/* Dreamy pastel sky glow layers */}
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#FFE4ED]/70 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-[#DDF2FF]/75 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-96 rounded-full bg-[#FFF5DF]/70 blur-3xl"
          aria-hidden="true"
        />

        {/* Crescent moon & floating clouds */}
        <div className="pointer-events-none absolute right-8 top-6 hidden sm:block" aria-hidden="true">
          <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_0_16px_rgba(255,244,186,0.9)]">
            <path
              d="M42 10 C28 12, 18 24, 20 38 C22 50, 34 58, 48 54 C36 52, 30 42, 32 30 C34 20, 38 14, 42 10 Z"
              fill="#FFF4B8"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="pointer-events-none absolute left-4 top-6 animate-float-drift opacity-90" aria-hidden="true">
          <KawaiiCloud className="h-10 w-16 sm:h-12 sm:w-20" />
        </div>
        <div
          className="pointer-events-none absolute right-24 top-12 hidden animate-float-slow opacity-85 md:block"
          style={{ animationDelay: '1.2s' }}
          aria-hidden="true"
        >
          <KawaiiCloud className="h-10 w-16" />
        </div>

        {/* Hidden Easter Egg Star ("sun ek imp chej bathani hh") */}
        <button
          type="button"
          onClick={onDiscoverStar}
          aria-label="Mysterious twinkling secret star"
          title="A mysterious twinkling star... click me!"
          className="group absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-125 active:scale-95 sm:right-24 sm:top-7"
        >
          <KawaiiStar
            className={`h-9 w-9 animate-twinkle drop-shadow-[0_0_10px_rgba(255,224,138,0.9)] ${
              starDiscovered ? 'ring-2 ring-white/80 rounded-full' : ''
            }`}
          />
        </button>

        {/* Ambient decorative bows, hearts, flowers, sparkles */}
        <div className="pointer-events-none absolute bottom-6 left-8 hidden animate-sway lg:block" aria-hidden="true">
          <KawaiiBow className="h-11 w-14 opacity-90" />
        </div>
        <div
          className="pointer-events-none absolute bottom-10 left-1/3 hidden animate-float-slow sm:block"
          style={{ animationDelay: '0.8s' }}
          aria-hidden="true"
        >
          <KawaiiFlower className="h-9 w-9 opacity-90" />
        </div>
        <div
          className="pointer-events-none absolute left-1/2 top-6 hidden animate-twinkle sm:block"
          aria-hidden="true"
        >
          <KawaiiSparkle className="h-7 w-7" />
        </div>

        {/* Fairy Castle Silhouette on right */}
        <div className="pointer-events-none absolute -bottom-2 right-3 hidden opacity-85 lg:block" aria-hidden="true">
          <KawaiiCastle className="h-44 w-40 drop-shadow-md" />
        </div>

        {/* Main Hero Grid */}
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Plush Kitty Mascot on Fluffy Cloud */}
          <div className="hero-kitty-enter flex flex-col items-center lg:col-span-5">
            <div ref={kittyWrapRef} className="relative flex flex-col items-center">
              {/* Cute Speech Bubble */}
              <div className="clay-pill mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-sm font-extrabold text-[#6A3F7A] animate-float-slow">
                <span>Hey Broski!</span>
                <KawaiiHeart className="h-4 w-4" />
              </div>

              {/* Kitty */}
              <div className="relative">
                <KawaiiKitty expression="winking" className="h-48 w-48 drop-shadow-[0_14px_24px_rgba(128,82,143,0.18)] sm:h-56 sm:w-56" />
                <KawaiiHeart className="pointer-events-none absolute -left-3 top-10 h-7 w-7 animate-float-slow" />
                <KawaiiSparkle className="pointer-events-none absolute -right-2 top-6 h-7 w-7 animate-twinkle" />
              </div>

              {/* Fluffy Cloud Cushion */}
              <div className="-mt-6 flex items-center justify-center">
                <div className="h-12 w-56 rounded-full bg-gradient-to-b from-white via-[#FFF2F8] to-[#F3DCF7] shadow-[0_10px_24px_rgba(128,82,143,0.14),inset_0_4px_6px_rgba(255,255,255,0.95)] sm:w-64" />
              </div>
            </div>
          </div>

          {/* Right: Title, Badge, Welcome Copy & CTA */}
          <div ref={titleWrapRef} className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <div className="hero-stagger clay-pill mb-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold tracking-wide text-[#7B4B8B] sm:text-sm">
              <KawaiiBow className="h-5 w-6" />
              <span>Your very own little wonderland</span>
            </div>

            <h1 className="hero-stagger font-[var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-[#543263] drop-shadow-[0_3px_0_rgba(255,255,255,0.92)] sm:text-5xl lg:text-6xl">
              The Little Broski{' '}
              <span className="bg-gradient-to-r from-[#D65A99] via-[#A667C9] to-[#D65A99] bg-clip-text text-transparent">
                Wonderland
              </span>
            </h1>

            <p className="hero-stagger mt-4 max-w-xl text-base font-bold leading-relaxed text-[#5F3C6E] sm:text-lg">
              A tiny little world filled with games, giggles, surprises and lots of pastel magic. Made
              just for you, Broski! ♡
            </p>

            <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={handleEnterClick}
                className="jelly-btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F494C0] via-[#E982B1] to-[#D678B8] px-7 py-3.5 font-[var(--font-display)] text-lg font-semibold text-white"
              >
                <Sparkles className="h-5 w-5" />
                <span>Enter Wonderland</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>

            <div className="hero-stagger mt-6 inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-1.5 text-xs font-bold text-[#7A4D8A] shadow-sm">
              <KawaiiHeart className="h-4 w-4" />
              <span>7 interactive activities, hidden Easter eggs & a special Christmas corner inside</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeHero;
