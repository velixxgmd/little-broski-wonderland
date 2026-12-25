import React from 'react';
import { KawaiiBow, KawaiiKitty, KawaiiSparkle, KawaiiStar } from '@/components/KawaiiIllustrations';

interface FooterProps {
  onDiscoverSparkle: () => void;
}

const Footer: React.FC<FooterProps> = ({ onDiscoverSparkle }) => {
  return (
    <footer className="relative z-10 mx-auto mt-12 w-full max-w-6xl px-3 pb-10 sm:px-5">
      <div className="clay-card relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#FFE4ED]/90 via-[#F0E8FF]/90 to-[#DDF2FF]/90 px-6 py-8 text-center">
        <div className="pointer-events-none absolute left-6 top-5 animate-twinkle" aria-hidden="true">
          <KawaiiStar className="h-6 w-6 opacity-80" />
        </div>
        <button
          type="button"
          onClick={onDiscoverSparkle}
          aria-label="Hidden footer sparkle surprise"
          title="A tiny hidden sparkle..."
          className="absolute right-6 top-5 flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-125 active:scale-95"
        >
          <KawaiiSparkle className="h-7 w-7 animate-twinkle" />
        </button>

        <div className="mx-auto flex items-center justify-center gap-3">
          <KawaiiBow className="h-8 w-10 animate-sway" />
          <KawaiiKitty expression="loving" className="h-16 w-16" />
          <KawaiiBow className="h-8 w-10 animate-sway" />
        </div>

        <p className="mt-3 font-[var(--font-display)] text-xl font-bold text-[#543263] sm:text-2xl">
          Made with lots of pastel pixels for my Broski ♡
        </p>
        <p className="mt-1.5 text-sm font-bold text-[#7A4D8A]">
          A tiny friendship gift, filled with random chaos and a whole lot of pastel magic.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
