import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Heart, Sparkles, Utensils, Moon } from 'lucide-react';
import type { CatAction, CatState } from '@/types/wonderland';
import {
  KawaiiCupcake,
  KawaiiHeart,
  KawaiiKitty,
  KawaiiStar,
} from '@/components/KawaiiIllustrations';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';
import { soundEngine } from '@/utils/sound';

const INITIAL_CAT_STATE: CatState = {
  happiness: 85,
  energy: 80,
  fullness: 75,
  expression: 'happy',
  lastMessage: "Meow! I'm your fluffy Wonderland kitty. Pet, play, feed, or rest with me anytime! ♡",
  totalInteractions: 0,
};

function clampStat(val: number): number {
  return Math.max(25, Math.min(100, val));
}

interface FloatingEffect {
  id: string;
  kind: 'heart' | 'star' | 'food' | 'zzz';
}

interface VirtualCatProps {
  onActivityEngaged: () => void;
}

const VirtualCat: React.FC<VirtualCatProps> = ({ onActivityEngaged }) => {
  const [cat, setCat] = useState<CatState>(() =>
    safeReadStorage<CatState>('virtual_cat_state', INITIAL_CAT_STATE),
  );
  const [effects, setEffects] = useState<FloatingEffect[]>([]);
  const kittyRef = useRef<HTMLDivElement | null>(null);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    safeWriteStorage('virtual_cat_state', cat);
  }, [cat]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutsRef.current = [];
    };
  }, []);

  const spawnEffect = (kind: FloatingEffect['kind']) => {
    const id = `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setEffects((prev) => [...prev, { id, kind }]);
    const tId = window.setTimeout(() => {
      setEffects((prev) => prev.filter((e) => e.id !== id));
    }, 2000);
    timeoutsRef.current.push(tId);
  };

  const interact = (action: CatAction) => {
    onActivityEngaged();

    if (kittyRef.current) {
      gsap.killTweensOf(kittyRef.current);
      if (action === 'play') {
        gsap.fromTo(
          kittyRef.current,
          { y: 0, rotation: 0 },
          { y: -18, rotation: 6, duration: 0.2, yoyo: true, repeat: 3, ease: 'power2.out' },
        );
      } else if (action === 'pet') {
        gsap.fromTo(
          kittyRef.current,
          { scale: 1 },
          { scale: 1.08, duration: 0.22, yoyo: true, repeat: 1, ease: 'back.out(2)' },
        );
      } else if (action === 'feed') {
        gsap.fromTo(
          kittyRef.current,
          { y: 0 },
          { y: -8, duration: 0.18, yoyo: true, repeat: 2, ease: 'sine.inOut' },
        );
      } else {
        gsap.fromTo(
          kittyRef.current,
          { scale: 1 },
          { scale: 0.96, duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.inOut' },
        );
      }
    }

    if (action === 'pet') {
      soundEngine.playPurr();
      spawnEffect('heart');
      const petLines = [
        'Mrrp! The kitty appreciates your pets! ♡',
        'Purrrr~ Maximum fluffiness achieved!',
        'Aww! Best Broski head-pats ever! ♡',
      ];
      setCat((prev) => ({
        happiness: clampStat(prev.happiness + 10),
        energy: prev.energy,
        fullness: prev.fullness,
        expression: 'loving',
        lastMessage: petLines[prev.totalInteractions % petLines.length],
        totalInteractions: prev.totalInteractions + 1,
      }));
    } else if (action === 'play') {
      soundEngine.playSparkle();
      spawnEffect('star');
      const playLines = [
        'Zoomies! The kitty is chasing sparkly pastel ribbons!',
        'Boing boing! That was super fun, Broski!',
        'Tiny paws doing happy little jumps everywhere!',
      ];
      setCat((prev) => ({
        happiness: clampStat(prev.happiness + 12),
        energy: clampStat(prev.energy - 6),
        fullness: clampStat(prev.fullness - 4),
        expression: 'excited',
        lastMessage: playLines[prev.totalInteractions % playLines.length],
        totalInteractions: prev.totalInteractions + 1,
      }));
    } else if (action === 'feed') {
      soundEngine.playPop(140);
      spawnEffect('food');
      const feedLines = [
        'Nom nom! Pastel strawberry cupcakes are the best!',
        'Yummy! The kitty gives this snack 10/10 stars!',
        'Happy tummy, happy kitty! Thank you, Broski! ♡',
      ];
      setCat((prev) => ({
        happiness: clampStat(prev.happiness + 6),
        energy: clampStat(prev.energy + 6),
        fullness: clampStat(prev.fullness + 14),
        expression: 'eating',
        lastMessage: feedLines[prev.totalInteractions % feedLines.length],
        totalInteractions: prev.totalInteractions + 1,
      }));
    } else {
      soundEngine.playBell();
      spawnEffect('zzz');
      setCat((prev) => ({
        happiness: clampStat(prev.happiness + 4),
        energy: clampStat(prev.energy + 16),
        fullness: prev.fullness,
        expression: 'sleepy',
        lastMessage: 'Zzz... taking a peaceful cloud nap. Sweet pastel dreams! ♡',
        totalInteractions: prev.totalInteractions + 1,
      }));
    }
  };

  const isResting = cat.expression === 'sleepy';

  return (
    <div className="clay-card rounded-[2rem] bg-gradient-to-br from-[#F4EBFF]/92 via-[#FFEBF4]/92 to-[#FFF5DF]/92 p-5 sm:p-7">
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-[#C44D8A] shadow-sm">
          <Heart className="h-3.5 w-3.5" />
          <span>Your Pastel Companion</span>
        </div>
        <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-[#543263] sm:text-3xl">
          Pet a Virtual Cat
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#7A4D8A]">
          Always happy to see you—zero stress, zero decay, pure cozy kitty vibes!
        </p>
      </div>

      <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
        {/* Kitty Stage */}
        <div
          className={`relative flex flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border-2 border-white p-6 shadow-[inset_0_4px_16px_rgba(128,82,143,0.1)] transition-colors duration-500 lg:col-span-7 ${
            isResting
              ? 'bg-gradient-to-b from-[#DFE5FF] via-[#EFE8FF] to-[#FFEAF3]'
              : 'bg-gradient-to-b from-[#FFE4ED] via-[#FFF4F9] to-[#DDF2FF]'
          }`}
        >
          {/* Floating interaction effects */}
          <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center gap-4">
            {effects.map((eff) => (
              <div key={eff.id} className="animate-heart-rise">
                {eff.kind === 'heart' && <KawaiiHeart className="h-9 w-9" />}
                {eff.kind === 'star' && <KawaiiStar className="h-9 w-9" />}
                {eff.kind === 'food' && <KawaiiCupcake className="h-10 w-10" />}
                {eff.kind === 'zzz' && (
                  <span className="font-[var(--font-display)] text-2xl font-bold text-[#80528F]">
                    Zzz
                  </span>
                )}
              </div>
            ))}
          </div>

          <div
            ref={kittyRef}
            onClick={() => interact('pet')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                interact('pet');
              }
            }}
            aria-label="Click to pet the virtual kitty"
            className="cursor-pointer select-none"
          >
            <KawaiiKitty expression={cat.expression} className="h-48 w-48 sm:h-56 sm:w-56" />
          </div>

          {/* Message Bubble */}
          <div className="clay-pill mt-2 max-w-md rounded-2xl bg-white/95 px-4 py-2.5 text-center text-sm font-bold text-[#543263]">
            {cat.lastMessage}
          </div>
        </div>

        {/* Controls & Stat Meters */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => interact('pet')}
              className="jelly-btn flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F7A1C8] to-[#E982B1] px-4 py-3.5 font-[var(--font-display)] text-base font-semibold text-white"
            >
              <Heart className="h-5 w-5" />
              <span>Pet</span>
            </button>

            <button
              type="button"
              onClick={() => interact('play')}
              className="jelly-btn flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#C8A8F8] to-[#A77CE8] px-4 py-3.5 font-[var(--font-display)] text-base font-semibold text-white"
            >
              <Sparkles className="h-5 w-5" />
              <span>Play</span>
            </button>

            <button
              type="button"
              onClick={() => interact('feed')}
              className="jelly-btn-soft flex items-center justify-center gap-2 rounded-2xl bg-[#FFF3CD] px-4 py-3.5 font-[var(--font-display)] text-base font-semibold text-[#6E490E]"
            >
              <Utensils className="h-5 w-5" />
              <span>Feed</span>
            </button>

            <button
              type="button"
              onClick={() => interact('rest')}
              className="jelly-btn-soft flex items-center justify-center gap-2 rounded-2xl bg-[#DDF2FF] px-4 py-3.5 font-[var(--font-display)] text-base font-semibold text-[#3A6084]"
            >
              <Moon className="h-5 w-5" />
              <span>Rest</span>
            </button>
          </div>

          {/* Cute Meters */}
          <div className="clay-card space-y-3.5 rounded-3xl bg-white/90 p-5">
            <StatBar label="Happiness" value={cat.happiness} barColor="from-[#F8BBD0] to-[#E982B1]" />
            <StatBar label="Energy" value={cat.energy} barColor="from-[#B9E4FF] to-[#87C4F5]" />
            <StatBar label="Fullness" value={cat.fullness} barColor="from-[#C5F0D8] to-[#7ED6A8]" />
            <p className="pt-1 text-center text-xs font-bold text-[#80528F]">
              Total cuddles &amp; moments shared: {cat.totalInteractions}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatBar: React.FC<{ label: string; value: number; barColor: string }> = ({
  label,
  value,
  barColor,
}) => (
  <div>
    <div className="mb-1 flex items-center justify-between text-xs font-extrabold text-[#6A3F7A]">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#F2E9F7] p-0.5 shadow-inner">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${barColor} transition-all duration-300`}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export default VirtualCat;
