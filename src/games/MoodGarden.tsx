import React, { useState } from 'react';
import {
  Sun,
  PartyPopper,
  Cloud,
  Coffee,
  CloudRain,
  Wind,
  Flower2,
  Smile,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { MOOD_OPTIONS } from '@/data/wonderlandData';
import type { ActivityId, CatExpression, MoodId, MoodOption } from '@/types/wonderland';
import {
  KawaiiButterfly,
  KawaiiCloud,
  KawaiiFlower,
  KawaiiHeart,
  KawaiiKitty,
  KawaiiMushroom,
  KawaiiSparkle,
  KawaiiStar,
} from '@/components/KawaiiIllustrations';
import { soundEngine } from '@/utils/sound';

interface MoodGardenProps {
  onActivityEngaged: () => void;
  onJumpToActivity: (id: ActivityId) => void;
  /** Mood chosen in the garden. It also tints the whole website. */
  selectedMoodId: MoodId | null;
  onMoodChange: (id: MoodId) => void;
}

function renderMoodIcon(id: MoodId): React.ReactNode {
  switch (id) {
    case 'happy':
      return <Sun className="h-4 w-4 text-[#D99B2B]" />;
    case 'excited':
      return <PartyPopper className="h-4 w-4 text-[#D65A99]" />;
    case 'tired':
      return <Cloud className="h-4 w-4 text-[#6B9EC8]" />;
    case 'bored':
      return <Coffee className="h-4 w-4 text-[#80528F]" />;
    case 'sad':
      return <CloudRain className="h-4 w-4 text-[#5D87B8]" />;
    case 'stressed':
      return <Wind className="h-4 w-4 text-[#3F916A]" />;
    case 'calm':
      return <Flower2 className="h-4 w-4 text-[#D66B9F]" />;
    case 'silly':
      return <Smile className="h-4 w-4 text-[#C44D8A]" />;
  }
}

function getGardenKittyExpression(id: MoodId): CatExpression {
  switch (id) {
    case 'happy':
      return 'happy';
    case 'excited':
    case 'silly':
      return 'excited';
    case 'tired':
    case 'calm':
      return 'sleepy';
    case 'sad':
    case 'stressed':
      return 'loving';
    case 'bored':
      return 'winking';
  }
}

const MoodGarden: React.FC<MoodGardenProps> = ({
  onActivityEngaged,
  onJumpToActivity,
  selectedMoodId,
  onMoodChange,
}) => {
  const selectedMood: MoodOption =
    MOOD_OPTIONS.find((mood) => mood.id === selectedMoodId) ?? MOOD_OPTIONS[0];
  const [pulseKey, setPulseKey] = useState<number>(0);

  const handleSelectMood = (mood: MoodOption) => {
    onActivityEngaged();
    soundEngine.playSparkle();
    onMoodChange(mood.id);
    setPulseKey((k) => k + 1);
  };

  return (
    <div className="clay-card rounded-[2rem] bg-gradient-to-br from-[#E6F8EE]/92 via-[#FFF5FA]/92 to-[#F0E8FF]/92 p-5 sm:p-7">
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-[#3A8460] shadow-sm">
          <Flower2 className="h-3.5 w-3.5" />
          <span>Interactive Pastel Garden</span>
        </div>
        <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-[#543263] sm:text-3xl">
          Mood Garden
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#7A4D8A]">
          How are you feeling right now, Broski? Pick a mood and watch the garden respond — the
          whole Wonderland changes colour with you!
        </p>
      </div>

      {/* Mood Selector Buttons */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {MOOD_OPTIONS.map((mood) => {
          const isSelected = mood.id === selectedMood.id;
          return (
            <button
              key={mood.id}
              type="button"
              onClick={() => handleSelectMood(mood)}
              aria-pressed={isSelected}
              className={`jelly-btn-soft flex items-center justify-center gap-2 rounded-2xl px-3.5 py-2.5 font-[var(--font-display)] text-sm font-semibold transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-[#F494C0] to-[#E982B1] text-white ring-4 ring-[#F8BBD0]/60'
                  : 'bg-white/90 text-[#543263] hover:bg-[#FFE4ED]'
              }`}
            >
              <span className={isSelected ? 'rounded-full bg-white/90 p-1' : ''}>
                {renderMoodIcon(mood.id)}
              </span>
              <span>{mood.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Garden Scene */}
      <div
        key={pulseKey}
        className={`relative mt-6 overflow-hidden rounded-[1.75rem] border-2 border-white bg-gradient-to-b ${selectedMood.skyGradient} p-5 shadow-[inset_0_4px_16px_rgba(128,82,143,0.1)] transition-colors duration-500 sm:p-7`}
      >
        {/* Floating sky clouds & butterflies */}
        <KawaiiCloud className="pointer-events-none absolute left-4 top-4 h-10 w-16 opacity-85 animate-float-drift" />
        <KawaiiCloud className="pointer-events-none absolute right-6 top-5 h-9 w-14 opacity-80 animate-float-slow" />
        <KawaiiButterfly className="pointer-events-none absolute right-14 top-16 h-9 w-9 animate-float-drift" />
        <KawaiiSparkle className="pointer-events-none absolute left-1/4 top-8 h-6 w-6 animate-twinkle" />
        <KawaiiStar className="pointer-events-none absolute right-1/3 top-7 h-7 w-7 animate-twinkle" />

        {/* Mood-reactive floating decoration */}
        <div className="pointer-events-none absolute left-10 top-16 flex gap-4 opacity-85" aria-hidden="true">
          {selectedMood.particleType === 'hearts' && <KawaiiHeart className="h-6 w-6 animate-float-slow" />}
          {selectedMood.particleType === 'stars' && <KawaiiStar className="h-7 w-7 animate-twinkle" />}
          {selectedMood.particleType === 'petals' && <KawaiiFlower className="h-7 w-7 animate-sway" />}
          {selectedMood.particleType === 'sunbeams' && (
            <div className="h-12 w-12 rounded-full bg-[#FFE89E]/80 blur-md" />
          )}
          {selectedMood.particleType === 'raindrops' && (
            <div className="flex gap-2">
              <span className="h-3 w-1.5 rounded-full bg-[#9AC8F5] animate-float-slow" />
              <span className="h-3 w-1.5 rounded-full bg-[#B9D8FA] animate-float-slow" />
            </div>
          )}
        </div>

        {/* Center Response + Garden Character */}
        <div className="relative z-10 grid items-center gap-6 pb-8 pt-6 md:grid-cols-12">
          <div className="flex flex-col items-center md:col-span-4">
            <KawaiiKitty
              expression={getGardenKittyExpression(selectedMood.id)}
              className="h-36 w-36 drop-shadow-md animate-float-slow sm:h-40 sm:w-40"
            />
          </div>

          <div className="md:col-span-8">
            <div className="clay-card rounded-3xl bg-white/92 p-5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4ED] px-3 py-1 text-xs font-extrabold text-[#7B4B8B]">
                <Sparkles className="h-3.5 w-3.5 text-[#E982B1]" />
                <span>Mood: {selectedMood.label}</span>
              </div>
              <p className="mt-3 font-[var(--font-display)] text-xl font-semibold leading-snug text-[#543263] sm:text-2xl">
                {selectedMood.message}
              </p>
              <p className="mt-2 text-xs font-bold text-[#80528F]">{selectedMood.gardenNote}</p>

              {selectedMood.suggestedActivity && selectedMood.suggestedLabel && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onJumpToActivity(selectedMood.suggestedActivity!);
                  }}
                  className="jelly-btn mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-5 py-2 font-[var(--font-display)] text-sm font-semibold text-white"
                >
                  <span>{selectedMood.suggestedLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Pastel Meadow Grass Foreground */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 rounded-t-[50%] bg-gradient-to-t from-[#BEEAD0] to-[#DDF5E7]" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-2 left-5 flex items-end gap-3" aria-hidden="true">
          <KawaiiFlower className="h-9 w-9 animate-sway" />
          <KawaiiMushroom className="h-8 w-8" />
        </div>
        <div className="pointer-events-none absolute bottom-2 right-5 flex items-end gap-3" aria-hidden="true">
          <KawaiiMushroom className="h-8 w-8" />
          <KawaiiFlower className="h-10 w-10 animate-sway" />
        </div>
      </div>
    </div>
  );
};

export default MoodGarden;
