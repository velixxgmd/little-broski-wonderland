import React from 'react';
import { Gift, Sparkles, Lock, CheckCircle2, Award } from 'lucide-react';
import type { HiddenEasterEggId, SurpriseProgress } from '@/types/wonderland';
import { KawaiiBow, KawaiiSparkle, KawaiiStar } from '@/components/KawaiiIllustrations';
import { soundEngine } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

interface SurprisesSectionProps {
  progress: SurpriseProgress;
  onOpenGiftBox: () => void;
  onClaimSpecialCard: () => void;
}

const EGG_META: { id: HiddenEasterEggId; title: string; hint: string }[] = [
  {
    id: 'hidden-bow',
    title: 'The Secret Pink Bow',
    hint: 'Hint: Try clicking the cute pink bow at the top-left of the navigation bar!',
  },
  {
    id: 'imp-chej-star',
    title: 'The "Imp Chej" Star',
    hint: 'Hint: Look for a mysterious twinkling star in the top-right sky of the Hero section!',
  },
  {
    id: 'secret-sparkle',
    title: 'The Footer Sparkle',
    hint: 'Hint: There is a tiny clickable sparkle hiding down in the pastel footer!',
  },
  {
    id: 'surprise-gift',
    title: 'The Wonderland Gift Box',
    hint: 'Hint: Click the pastel gift box right here to pop it open!',
  },
];

const UNLOCK_THRESHOLD = 3;

const SurprisesSection: React.FC<SurprisesSectionProps> = ({
  progress,
  onOpenGiftBox,
  onClaimSpecialCard,
}) => {
  const exploredCount = progress.visitedActivities.length;
  const isUnlocked = exploredCount >= UNLOCK_THRESHOLD;

  const handleGiftClick = () => {
    soundEngine.playCelebration();
    triggerConfetti({ count: 60, originX: 0.5, originY: 0.55 });
    onOpenGiftBox();
  };

  const handleClaim = () => {
    soundEngine.playCelebration();
    triggerConfetti({
      count: 75,
      originX: 0.5,
      originY: 0.5,
      palette: ['#FFE08A', '#F8BBD0', '#DCCBFF', '#DDF5E7', '#E982B1'],
    });
    onClaimSpecialCard();
  };

  return (
    <section
      id="surprises"
      className="relative z-10 mx-auto w-full max-w-6xl px-3 py-6 sm:px-5 sm:py-10"
    >
      <div className="mb-7 text-center">
        <div className="clay-pill mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#80528F]">
          <Gift className="h-3.5 w-3.5 text-[#E982B1]" />
          <span>Hidden Treasures &amp; Unlocks</span>
        </div>
        <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#543263] sm:text-4xl">
          Little Surprises &amp; Easter Eggs
        </h2>
        <p className="mt-2 text-sm font-bold text-[#7A4D8A]">
          Explore activities and click secret decorations around Wonderland to unlock every surprise!
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Surprise Unlock Card (Progression-based) */}
        <div className="clay-card flex flex-col justify-between rounded-[2rem] bg-gradient-to-br from-[#FFF4CC]/92 via-[#FFE8F2]/92 to-[#F0E8FF]/92 p-6 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#7B4B8B]">
                <Award className="h-3.5 w-3.5 text-[#D99B2B]" />
                <span>Explorer Unlock</span>
              </span>
              <span className="text-xs font-extrabold text-[#80528F]">
                {Math.min(exploredCount, UNLOCK_THRESHOLD)}/{UNLOCK_THRESHOLD} Activities Tried
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/80 p-0.5 shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F8BBD0] via-[#E982B1] to-[#C8A8F8] transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.round((exploredCount / UNLOCK_THRESHOLD) * 100))}%`,
                }}
              />
            </div>

            {isUnlocked ? (
              <div className="mt-5 rounded-3xl border-2 border-[#F2C36B] bg-white/95 p-5 text-center shadow-sm">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF5DF]">
                  <KawaiiStar className="h-9 w-9" />
                </div>
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#543263]">
                  Official Certified Broski Award! ♡
                </h3>
                <p className="mt-2 text-sm font-bold leading-relaxed text-[#6E457E]">
                  Awarded to Priyanshi for elite late-night conversations, legendary voice notes,
                  unexpected website-building kindness, and surviving the Hyderabad–Delhi distance
                  with maximum chaos!
                </p>
                {!progress.specialCardClaimed ? (
                  <button
                    type="button"
                    onClick={handleClaim}
                    className="jelly-btn mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-5 py-2.5 font-[var(--font-display)] text-sm font-semibold text-white"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Celebrate Unlock!</span>
                  </button>
                ) : (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#DDF5E7] px-3.5 py-1 text-xs font-extrabold text-[#2E7D57]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Certificate Claimed &amp; Saved!</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-5 flex flex-col items-center rounded-3xl border-2 border-dashed border-white bg-white/65 p-6 text-center">
                <Lock className="h-8 w-8 text-[#9D74B0]" />
                <h3 className="mt-2 font-[var(--font-display)] text-xl font-bold text-[#543263]">
                  Secret Broski Certificate Locked
                </h3>
                <p className="mt-1 text-sm font-bold text-[#7A4D8A]">
                  Play or interact with {UNLOCK_THRESHOLD - exploredCount} more Wonderland{' '}
                  {UNLOCK_THRESHOLD - exploredCount === 1 ? 'activity' : 'activities'} to unlock
                  this special surprise card!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Animated Surprise Gift Box + Easter Egg Tracker */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          {/* Gift Box */}
          <div className="clay-card flex flex-col items-center justify-between gap-4 rounded-[2rem] bg-gradient-to-r from-[#FFE4ED]/92 to-[#F0E8FF]/92 p-5 sm:flex-row">
            <button
              type="button"
              onClick={handleGiftClick}
              aria-label="Open animated surprise gift box"
              className="group relative flex h-28 w-28 shrink-0 cursor-pointer flex-col items-center justify-end"
            >
              <div
                style={{
                  transformOrigin: 'left bottom',
                  transform: progress.giftOpened ? 'translateY(-10px) rotate(-22deg)' : 'rotate(0deg)',
                }}
                className="relative z-20 flex h-7 w-24 items-center justify-center rounded-xl border-2 border-white bg-[#E982B1] shadow-sm transition-transform duration-300 group-hover:scale-105"
              >
                <div className="h-full w-4 bg-[#FFF5DF]" />
                <KawaiiBow className="absolute -top-5 h-7 w-9" />
              </div>
              <div className="relative z-10 -mt-0.5 flex h-16 w-20 items-center justify-center rounded-b-xl border-2 border-white bg-[#DCCBFF] shadow-md">
                <div className="h-full w-4 bg-[#FFF5DF]" />
              </div>
            </button>

            <div className="text-center sm:text-left">
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#543263]">
                Tiny Mystery Gift Box
              </h3>
              <p className="mt-1 text-sm font-bold text-[#6E457E]">
                {progress.giftOpened
                  ? 'Pop! Inside: a lifetime supply of pastel sparkles, good vibes, and zero-pressure friendship! ♡'
                  : 'Tap the wrapped gift box to pop the lid open and reveal a tiny surprise!'}
              </p>
              <button
                type="button"
                onClick={handleGiftClick}
                className="jelly-btn-soft mt-3 rounded-full bg-white px-4 py-1.5 font-[var(--font-display)] text-xs font-semibold text-[#C44D8A]"
              >
                {progress.giftOpened ? 'Pop Confetti Again!' : 'Open Gift Box'}
              </button>
            </div>
          </div>

          {/* Discoverable Easter Eggs List */}
          <div className="clay-card rounded-[2rem] bg-white/85 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#543263]">
                Hidden Easter Eggs Found
              </h3>
              <span className="rounded-full bg-[#FFE4ED] px-3 py-0.5 text-xs font-extrabold text-[#C44D8A]">
                {progress.discoveredEggs.length}/{EGG_META.length}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {EGG_META.map((egg) => {
                const found = progress.discoveredEggs.includes(egg.id);
                return (
                  <div
                    key={egg.id}
                    className={`rounded-2xl border px-3.5 py-2.5 text-xs ${
                      found
                        ? 'border-[#B6E6CE] bg-[#EDFBF2] text-[#2E7D57]'
                        : 'border-[#EFE2F8] bg-[#FAF6FF] text-[#7A4D8A]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-extrabold">
                      {found ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <KawaiiSparkle className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{egg.title}</span>
                    </div>
                    <p className="mt-1 font-semibold opacity-90">
                      {found ? 'Discovered! Nice eye, Broski!' : egg.hint}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SurprisesSection;
