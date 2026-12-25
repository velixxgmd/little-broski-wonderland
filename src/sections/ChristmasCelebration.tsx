import React, { useEffect, useState } from 'react';
import {
  Gift,
  Music,
  Sparkles,
  Star,
  Snowflake,
  Edit3,
  Check,
  Camera,
} from 'lucide-react';
import {
  CHRISTMAS_ORNAMENTS,
  CHRISTMAS_PRESENT_SURPRISES,
  DEFAULT_CHRISTMAS_MEMORIES,
} from '@/data/wonderlandData';
import type { ChristmasMemorySlot, ChristmasOrnament } from '@/types/wonderland';
import {
  KawaiiBow,
  KawaiiGingerbread,
  KawaiiKitty,
  KawaiiSparkle,
} from '@/components/KawaiiIllustrations';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';
import { soundEngine } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

interface ChristmasCelebrationProps {
  soundEnabled: boolean;
  onEnableSound: () => void;
  onActivityEngaged: () => void;
}

const ORNAMENT_COLORS: Record<ChristmasOrnament['color'], string> = {
  pink: '#F8BBD0',
  lavender: '#DCCBFF',
  gold: '#FFE08A',
  mint: '#C5F0D8',
  blue: '#C4E6FF',
};

const SNOWFLAKES = Array.from({ length: 18 }, (_, i) => ({
  id: `snow-${i}`,
  left: `${(i * 19 + 4) % 96}%`,
  size: 5 + (i % 4) * 2.5,
  duration: `${6 + (i % 5) * 1.8}s`,
  delay: `${(i % 6) * 0.9}s`,
}));

const ChristmasCelebration: React.FC<ChristmasCelebrationProps> = ({
  soundEnabled,
  onEnableSound,
  onActivityEngaged,
}) => {
  const [selectedOrnament, setSelectedOrnament] = useState<ChristmasOrnament | null>(null);
  const [starSparkling, setStarSparkling] = useState<boolean>(false);
  const [presentOpen, setPresentOpen] = useState<boolean>(false);
  const [presentIndex, setPresentIndex] = useState<number>(0);
  const [musicOn, setMusicOn] = useState<boolean>(false);
  const [memories, setMemories] = useState<ChristmasMemorySlot[]>(() =>
    safeReadStorage<ChristmasMemorySlot[]>('christmas_memories', [...DEFAULT_CHRISTMAS_MEMORIES]),
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftCaption, setDraftCaption] = useState<string>('');

  useEffect(() => {
    if (!soundEnabled && musicOn) {
      setMusicOn(false);
      soundEngine.stopChristmasMusic();
    }
  }, [soundEnabled, musicOn]);

  useEffect(() => {
    return () => {
      soundEngine.stopChristmasMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    onActivityEngaged();
    if (!soundEnabled) {
      onEnableSound();
      soundEngine.setEnabled(true);
      soundEngine.startChristmasMusic();
      setMusicOn(true);
      return;
    }
    if (musicOn) {
      soundEngine.stopChristmasMusic();
      setMusicOn(false);
    } else {
      soundEngine.startChristmasMusic();
      setMusicOn(true);
    }
  };

  const handleOrnamentClick = (orn: ChristmasOrnament) => {
    onActivityEngaged();
    soundEngine.playBell();
    setSelectedOrnament(orn);
  };

  const handleTreeStarClick = () => {
    onActivityEngaged();
    soundEngine.playCelebration();
    setStarSparkling(true);
    triggerConfetti({
      count: 60,
      originX: 0.35,
      originY: 0.45,
      snowflakes: true,
      palette: ['#FFE08A', '#F8BBD0', '#DCCBFF', '#FFFFFF', '#DDF5E7'],
    });
    window.setTimeout(() => setStarSparkling(false), 1400);
  };

  const handleTogglePresent = () => {
    onActivityEngaged();
    if (!presentOpen) {
      soundEngine.playCelebration();
      triggerConfetti({
        count: 65,
        originX: 0.65,
        originY: 0.55,
        snowflakes: true,
        palette: ['#F8BBD0', '#FFE08A', '#DCCBFF', '#DDF5E7', '#FFFFFF'],
      });
      setPresentOpen(true);
    } else {
      soundEngine.playClick();
      setPresentOpen(false);
      setPresentIndex((prev) => (prev + 1) % CHRISTMAS_PRESENT_SURPRISES.length);
    }
  };

  const startEditMemory = (slot: ChristmasMemorySlot) => {
    setEditingId(slot.id);
    setDraftCaption(slot.caption);
  };

  const saveEditMemory = (id: string) => {
    const updated = memories.map((m) =>
      m.id === id ? { ...m, caption: draftCaption.trim() || m.caption } : m,
    );
    setMemories(updated);
    safeWriteStorage('christmas_memories', updated);
    setEditingId(null);
    soundEngine.playPop(100);
  };

  return (
    <section
      id="christmas"
      className="relative z-10 mx-auto w-full max-w-6xl px-3 py-8 sm:px-5 sm:py-12"
    >
      <div className="clay-card relative overflow-hidden rounded-[2.25rem] bg-gradient-to-b from-[#F5E8FF]/92 via-[#FFE9F2]/92 to-[#E5F7EE]/92 p-5 sm:p-8 lg:p-10">
        {/* Gentle Falling Snowflakes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
              className="absolute -top-3 rounded-full bg-white/85 shadow-[0_0_8px_rgba(255,255,255,0.95)] animate-snow-fall"
            />
          ))}
        </div>

        {/* Top Fairy Lights Garland */}
        <div className="pointer-events-none mb-5 flex items-center justify-around px-2" aria-hidden="true">
          {['#F8BBD0', '#FFE08A', '#DCCBFF', '#C5F0D8', '#C4E6FF', '#F8BBD0', '#FFE08A', '#DCCBFF'].map(
            (color, idx) => (
              <span
                key={idx}
                style={{ backgroundColor: color, animationDelay: `${idx * 0.25}s` }}
                className="h-3.5 w-3.5 rounded-full border-2 border-white shadow-[0_0_12px_rgba(255,224,138,0.85)] animate-twinkle"
              />
            ),
          )}
        </div>

        {/* Header + Optional Music-Box Toggle */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <div className="clay-pill inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-extrabold text-[#C44D8A]">
              <Snowflake className="h-3.5 w-3.5" />
              <span>Special Pastel Christmas Corner</span>
            </div>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold text-[#543263] sm:text-4xl">
              Merry Christmas, Broski!!
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleMusic}
            className={`jelly-btn-soft inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-[var(--font-display)] text-xs font-semibold sm:text-sm ${
              musicOn
                ? 'bg-gradient-to-r from-[#F494C0] to-[#E982B1] text-white'
                : 'bg-white/90 text-[#6A3F7A]'
            }`}
          >
            <Music className="h-4 w-4" />
            <span>{musicOn ? 'Pause Music Box' : 'Play Pastel Music Box'}</span>
          </button>
        </div>

        {/* Main Greeting Card + Winter Kitty */}
        <div className="relative z-10 mt-6 grid items-center gap-6 lg:grid-cols-12">
          <div className="paper-texture relative rounded-3xl border-2 border-white p-6 shadow-[0_14px_28px_rgba(128,82,143,0.12)] sm:p-7 lg:col-span-8">
            <div className="absolute -top-4 left-6">
              <KawaiiBow className="h-9 w-11 drop-shadow-sm" />
            </div>
            <div className="space-y-3 pt-2 text-sm font-bold leading-relaxed text-[#543263] sm:text-base">
              <p className="font-[var(--font-display)] text-lg font-bold text-[#C44D8A] sm:text-xl">
                HEYYY BROSKIIII!! Merry Christmas!! ♡
              </p>
              <p>
                I hope your day is filled with happiness, lots of smiles, good food, cute little
                surprises and all the lovely things you deserve!
              </p>
              <p>
                Even though we&apos;re miles apart, here&apos;s a tiny virtual Christmas corner just
                for you. Thank you for all the random conversations, voice notes, silly jokes and
                unexpected memories.
              </p>
              <p>
                May your Christmas be as wonderful and chaotic as you are. Stay the amazing Broski
                you are!!
              </p>
              <p>
                Sending you a whole bunch of virtual hugs, sparkles, flowers and Christmas magic!!
              </p>
              <p className="font-[var(--font-display)] text-lg font-bold text-[#C44D8A]">
                MERRY CHRISTMASSSS!! ♡
              </p>
            </div>
          </div>

          {/* Winter Kitty & Gingerbread */}
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-white bg-white/70 p-5 text-center lg:col-span-4">
            <KawaiiKitty expression="loving" festive className="h-44 w-44 drop-shadow-md animate-float-slow" />
            <div className="mt-2 flex items-center gap-3">
              <KawaiiGingerbread className="h-11 w-11 animate-sway" />
              <div className="text-left">
                <div className="font-[var(--font-display)] text-base font-bold text-[#543263]">
                  Winter Broski Kitty
                </div>
                <div className="text-xs font-bold text-[#7A4D8A]">
                  Wearing a tiny pastel Santa hat just for you!
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Christmas Tree + 3D Present Reveal */}
        <div className="relative z-10 mt-8 grid gap-6 lg:grid-cols-12">
          {/* Interactive Pastel Tree */}
          <div className="clay-card flex flex-col items-center rounded-3xl bg-white/80 p-5 sm:p-6 lg:col-span-7">
            <div className="mb-2 text-center">
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#543263] sm:text-2xl">
                Interactive Pastel Christmas Tree
              </h3>
              <p className="text-xs font-bold text-[#7A4D8A] sm:text-sm">
                Tap the top star for sparkles, or click any ornament to reveal a Christmas wish!
              </p>
            </div>

            <div className="relative mx-auto mt-2 h-80 w-full max-w-xs sm:h-96 sm:max-w-sm">
              {/* Tree SVG */}
              <svg viewBox="0 0 260 300" className="h-full w-full drop-shadow-md" aria-hidden="true">
                {/* Snowy ground */}
                <ellipse cx="130" cy="276" rx="110" ry="18" fill="#FFFFFF" opacity="0.95" />
                {/* Trunk */}
                <rect x="114" y="242" width="32" height="34" rx="8" fill="#E3BFA4" stroke="#FFFFFF" strokeWidth="2.5" />
                {/* Layered pastel mint pine */}
                <path d="M130 105 L220 248 H40 Z" fill="#B6E6CE" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M130 68 L202 184 H58 Z" fill="#C9EFE0" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M130 34 L182 126 H78 Z" fill="#DDF7EC" stroke="#FFFFFF" strokeWidth="3.5" strokeLinejoin="round" />
                {/* Soft pastel garlands */}
                <path d="M88 118 Q130 136 172 118" stroke="#FFE08A" strokeWidth="4" strokeDasharray="6 6" fill="none" strokeLinecap="round" />
                <path d="M68 176 Q130 198 192 176" stroke="#F8BBD0" strokeWidth="4" strokeDasharray="6 6" fill="none" strokeLinecap="round" />
                <path d="M52 232 Q130 256 208 232" stroke="#DCCBFF" strokeWidth="4" strokeDasharray="6 6" fill="none" strokeLinecap="round" />
              </svg>

              {/* Clickable Top Star */}
              <button
                type="button"
                onClick={handleTreeStarClick}
                aria-label="Click the Christmas tree star for a sparkle burst"
                className={`absolute left-1/2 top-2 z-20 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full transition-transform hover:scale-125 active:scale-95 ${
                  starSparkling ? 'scale-125' : ''
                }`}
              >
                <Star className="h-10 w-10 fill-[#FFE08A] text-white drop-shadow-[0_0_12px_rgba(255,224,138,0.95)]" />
              </button>

              {/* 8 Clickable Ornaments */}
              {CHRISTMAS_ORNAMENTS.map((orn) => {
                const isSelected = selectedOrnament?.id === orn.id;
                return (
                  <button
                    key={orn.id}
                    type="button"
                    onClick={() => handleOrnamentClick(orn)}
                    aria-label={`Open ornament: ${orn.title}`}
                    style={{
                      left: `${orn.x}%`,
                      top: `${orn.y}%`,
                      backgroundColor: ORNAMENT_COLORS[orn.color],
                    }}
                    className={`absolute z-20 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_4px_10px_rgba(128,82,143,0.25)] transition-transform hover:scale-125 active:scale-95 sm:h-8 sm:w-8 ${
                      isSelected ? 'scale-125 ring-4 ring-[#E982B1]/60' : ''
                    }`}
                  >
                    <span className="block h-2 w-2 translate-x-1 -translate-y-1 rounded-full bg-white/75" />
                  </button>
                );
              })}
            </div>

            {/* Ornament Wish Display */}
            <div className="mt-3 w-full rounded-2xl border-2 border-white bg-gradient-to-r from-[#FFE4ED] via-[#FFF5DF] to-[#F0E8FF] p-4 text-center">
              {selectedOrnament ? (
                <>
                  <div className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#C44D8A]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{selectedOrnament.title}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#543263]">{selectedOrnament.wish}</p>
                </>
              ) : (
                <p className="text-sm font-bold text-[#7A4D8A]">
                  Tap any pastel ornament on the tree to reveal a little Christmas wish!
                </p>
              )}
            </div>
          </div>

          {/* 3D Animated Christmas Present Reveal */}
          <div className="clay-card flex flex-col items-center justify-between rounded-3xl bg-gradient-to-br from-[#FFF5DF] via-[#FFE9F2] to-[#F0E8FF] p-6 text-center lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#C44D8A]">
                <Gift className="h-3.5 w-3.5" />
                <span>Festive Present Box</span>
              </div>
              <h3 className="mt-2 font-[var(--font-display)] text-xl font-bold text-[#543263] sm:text-2xl">
                Unwrap Your Gift!
              </h3>
              <p className="mt-1 text-xs font-bold text-[#7A4D8A] sm:text-sm">
                Click the wrapped pastel box to pop the lid open!
              </p>
            </div>

            {/* 3D Present Box */}
            <div className="perspective-1000 my-6 flex flex-col items-center">
              <button
                type="button"
                onClick={handleTogglePresent}
                aria-label={presentOpen ? 'Close Christmas present' : 'Open Christmas present'}
                className="group relative flex h-44 w-44 cursor-pointer flex-col items-center justify-end"
              >
                {/* Rising sparkle inside when open */}
                <div
                  className={`pointer-events-none absolute top-0 z-10 transition-all duration-500 ${
                    presentOpen ? '-translate-y-4 scale-110 opacity-100' : 'translate-y-8 scale-50 opacity-0'
                  }`}
                >
                  <KawaiiSparkle className="h-14 w-14 animate-twinkle" />
                </div>

                {/* Animated Lid */}
                <div
                  style={{
                    transformOrigin: 'left bottom',
                    transform: presentOpen ? 'translateY(-18px) rotate(-26deg)' : 'rotate(0deg)',
                  }}
                  className="relative z-20 flex h-11 w-40 items-center justify-center rounded-2xl border-2 border-white bg-gradient-to-r from-[#F6A6CA] via-[#E982B1] to-[#F6A6CA] shadow-md transition-transform duration-500 group-hover:scale-105"
                >
                  <div className="h-full w-7 bg-[#FFF2C6]" />
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2">
                    <KawaiiBow className="h-10 w-12" />
                  </div>
                </div>

                {/* Box Base */}
                <div className="relative z-10 -mt-1 flex h-28 w-36 items-center justify-center rounded-b-2xl border-2 border-white bg-gradient-to-br from-[#F8BBD0] via-[#E8D5FF] to-[#F8BBD0] shadow-[0_14px_24px_rgba(128,82,143,0.2)]">
                  <div className="h-full w-7 bg-[#FFF2C6]" />
                </div>
              </button>
            </div>

            {/* Revealed Present Message */}
            {presentOpen ? (
              <div className="w-full rounded-2xl border-2 border-white bg-white/95 p-4 shadow-sm">
                <p className="text-sm font-bold leading-relaxed text-[#543263]">
                  {CHRISTMAS_PRESENT_SURPRISES[presentIndex]}
                </p>
                <button
                  type="button"
                  onClick={handleTogglePresent}
                  className="jelly-btn-soft mt-3 rounded-full bg-[#F0E8FF] px-4 py-1.5 font-[var(--font-display)] text-xs font-semibold text-[#6A3F7A]"
                >
                  Close &amp; Rewrap Present
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleTogglePresent}
                className="jelly-btn rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-6 py-2.5 font-[var(--font-display)] text-sm font-semibold text-white"
              >
                Open Christmas Present
              </button>
            )}
          </div>
        </div>

        {/* Customizable Christmas Photo / Memory Space */}
        <div className="relative z-10 mt-8">
          <div className="mb-4 text-center">
            <h3 className="font-[var(--font-display)] text-xl font-bold text-[#543263] sm:text-2xl">
              Christmas Memory Keepsake Corner
            </h3>
            <p className="text-xs font-bold text-[#7A4D8A] sm:text-sm">
              A cosy little polaroid wall ready for your own festive notes and future snapshots!
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {memories.map((slot) => {
              const isEditing = editingId === slot.id;
              return (
                <div
                  key={slot.id}
                  className="clay-card flex flex-col rounded-3xl bg-white/90 p-3.5 shadow-sm"
                >
                  <div
                    className={`flex h-32 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/95 bg-gradient-to-br ${slot.tint} p-4 text-center`}
                  >
                    <Camera className="h-7 w-7 text-[#80528F]/70" />
                    <span className="mt-1.5 font-[var(--font-display)] text-sm font-bold text-[#6A3F7A]">
                      {slot.title}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-1 flex-col justify-between gap-2 px-1">
                    {isEditing ? (
                      <div className="space-y-2">
                        <textarea
                          value={draftCaption}
                          onChange={(e) => setDraftCaption(e.target.value)}
                          rows={2}
                          aria-label={`Edit caption for ${slot.title}`}
                          className="w-full rounded-xl border-2 border-[#E982B1] bg-white p-2 text-xs font-semibold text-[#543263]"
                        />
                        <button
                          type="button"
                          onClick={() => saveEditMemory(slot.id)}
                          className="jelly-btn inline-flex items-center gap-1 rounded-full bg-[#E982B1] px-3 py-1 text-xs font-bold text-white"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Save Note</span>
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs font-bold leading-relaxed text-[#6E457E]">
                          {slot.caption}
                        </p>
                        <button
                          type="button"
                          onClick={() => startEditMemory(slot)}
                          className="inline-flex w-fit items-center gap-1 text-[11px] font-extrabold text-[#C44D8A] hover:underline"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Customise note</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChristmasCelebration;
