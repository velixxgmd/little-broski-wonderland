import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X, Sparkles } from 'lucide-react';
import type {
  ActivityId,
  HiddenEasterEggId,
  MoodId,
  SurpriseProgress,
  UserPreferences,
} from '@/types/wonderland';
import { HIDDEN_BOW_COMPLIMENTS, MOOD_OPTIONS } from '@/data/wonderlandData';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';
import { soundEngine } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

import ThreeBackground from '@/components/ThreeBackground';
import Navigation, { type NavTarget } from '@/components/Navigation';
import Footer from '@/components/Footer';
import { KawaiiBow, KawaiiSparkle, KawaiiStar } from '@/components/KawaiiIllustrations';

import WelcomeHero from '@/sections/WelcomeHero';
import ActivityDashboard from '@/sections/ActivityDashboard';
import ChristmasCelebration from '@/sections/ChristmasCelebration';
import SurprisesSection from '@/sections/SurprisesSection';

import CatchTheChaos from '@/games/CatchTheChaos';
import MemoryMatch from '@/games/MemoryMatch';
import ChaosWheel from '@/games/ChaosWheel';
import MoodGarden from '@/games/MoodGarden';
import VirtualCat from '@/games/VirtualCat';
import SecretEnvelope from '@/games/SecretEnvelope';

const INITIAL_PROGRESS: SurpriseProgress = {
  visitedActivities: [],
  discoveredEggs: [],
  giftOpened: false,
  specialCardClaimed: false,
};

interface EasterEggToast {
  title: string;
  message: string;
  kind: 'bow' | 'star' | 'sparkle';
}

const STAGE_TABS: { id: Exclude<ActivityId, 'christmas'>; label: string }[] = [
  { id: 'catch-chaos', label: 'Catch the Chaos' },
  { id: 'memory-match', label: 'Memory Match' },
  { id: 'chaos-wheel', label: 'Chaos Wheel' },
  { id: 'mood-garden', label: 'Mood Garden' },
  { id: 'virtual-cat', label: 'Virtual Kitty' },
  { id: 'secret-envelope', label: 'Secret Envelope' },
];

export function App() {
  // Sound must be OFF by default per spec
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const prefs = safeReadStorage<UserPreferences>('user_prefs', {
      sound: { enabled: false, christmasMusicEnabled: false },
    });
    return prefs.sound?.enabled === true;
  });

  const [activeActivity, setActiveActivity] =
    useState<Exclude<ActivityId, 'christmas'>>('catch-chaos');
  const [activeNav, setActiveNav] = useState<NavTarget>('home');
  const [progress, setProgress] = useState<SurpriseProgress>(() =>
    safeReadStorage<SurpriseProgress>('surprise_progress', INITIAL_PROGRESS),
  );
  // Mood chosen in the Mood Garden. It tints the whole Wonderland.
  const [siteMoodId, setSiteMoodId] = useState<MoodId | null>(() => {
    const saved = safeReadStorage<MoodId | null>(
      'site_mood',
      null,
      (value): value is MoodId | null =>
        value === null ||
        (typeof value === 'string' && MOOD_OPTIONS.some((mood) => mood.id === value)),
    );
    return saved;
  });
  const [toast, setToast] = useState<EasterEggToast | null>(null);
  const bowClickCountRef = useRef<number>(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Sync sound engine with state
  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    safeWriteStorage<UserPreferences>('user_prefs', {
      sound: { enabled: soundEnabled, christmasMusicEnabled: false },
    });
  }, [soundEnabled]);

  // Persist surprise progress
  useEffect(() => {
    safeWriteStorage('surprise_progress', progress);
  }, [progress]);

  // Persist the chosen mood so the tint survives a refresh
  useEffect(() => {
    safeWriteStorage<MoodId | null>('site_mood', siteMoodId);
  }, [siteMoodId]);

  // Clean up audio & timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      soundEngine.stopChristmasMusic();
    };
  }, []);

  // Subtle GSAP transition when switching active activity
  useEffect(() => {
    if (!stageRef.current) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.25, y: 14 },
        { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity' },
      );
    }, stageRef);

    return () => ctx.revert();
  }, [activeActivity]);

  const showToast = useCallback((next: EasterEggToast) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(next);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const markActivityEngaged = useCallback((id: ActivityId) => {
    setProgress((prev) => {
      if (prev.visitedActivities.includes(id)) return prev;
      return { ...prev, visitedActivities: [...prev.visitedActivities, id] };
    });
  }, []);

  const markEggDiscovered = useCallback((id: HiddenEasterEggId) => {
    setProgress((prev) => {
      if (prev.discoveredEggs.includes(id)) return prev;
      return { ...prev, discoveredEggs: [...prev.discoveredEggs, id] };
    });
  }, []);

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectActivity = (id: ActivityId) => {
    if (id === 'christmas') {
      setActiveNav('christmas');
      scrollToElement('christmas');
      return;
    }
    setActiveActivity(id);
    if (id === 'mood-garden') setActiveNav('mood-garden');
    else if (id === 'virtual-cat') setActiveNav('virtual-cat');
    else setActiveNav('games');
    window.setTimeout(() => scrollToElement('activity-stage'), 60);
  };

  const handleNavigate = (target: NavTarget) => {
    setActiveNav(target);
    if (target === 'home') {
      scrollToElement('home');
    } else if (target === 'games') {
      scrollToElement('games');
    } else if (target === 'mood-garden') {
      setActiveActivity('mood-garden');
      window.setTimeout(() => scrollToElement('activity-stage'), 60);
    } else if (target === 'virtual-cat') {
      setActiveActivity('virtual-cat');
      window.setTimeout(() => scrollToElement('activity-stage'), 60);
    } else if (target === 'christmas') {
      scrollToElement('christmas');
    } else if (target === 'surprises') {
      scrollToElement('surprises');
    }
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.playSparkle();
      }
      return next;
    });
  };

  const handleDiscoverBow = () => {
    markEggDiscovered('hidden-bow');
    soundEngine.playSparkle();
    triggerConfetti({ count: 32, originX: 0.18, originY: 0.12 });
    const compliment =
      HIDDEN_BOW_COMPLIMENTS[bowClickCountRef.current % HIDDEN_BOW_COMPLIMENTS.length];
    bowClickCountRef.current += 1;
    showToast({
      title: 'Hidden Bow Found!',
      message: compliment,
      kind: 'bow',
    });
  };

  const handleDiscoverStar = () => {
    markEggDiscovered('imp-chej-star');
    soundEngine.playCelebration();
    triggerConfetti({ count: 44, originX: 0.8, originY: 0.2 });
    showToast({
      title: 'sun ek imp chej bathani hh...',
      message: 'WAIT. IS THIS THE IMPORTANT CHEJ?? (Prepare for a random song ambush!)',
      kind: 'star',
    });
  };

  const handleDiscoverSparkle = () => {
    markEggDiscovered('secret-sparkle');
    soundEngine.playBell();
    triggerConfetti({ count: 36, originX: 0.82, originY: 0.85 });
    showToast({
      title: 'Secret Footer Sparkle!',
      message:
        'You scrolled all the way down and clicked the tiniest sparkle. Elite explorer energy, Broski! ♡',
      kind: 'sparkle',
    });
  };

  const handleOpenGiftBox = () => {
    markEggDiscovered('surprise-gift');
    setProgress((prev) => ({ ...prev, giftOpened: true }));
  };

  const handleClaimSpecialCard = () => {
    setProgress((prev) => ({ ...prev, specialCardClaimed: true }));
  };

  const activeMood = siteMoodId
    ? MOOD_OPTIONS.find((mood) => mood.id === siteMoodId) ?? null
    : null;
  const moodHexes = activeMood ? activeMood.skyGradient.match(/#[0-9a-fA-F]{6}/g) ?? [] : [];
  const moodTint =
    moodHexes.length >= 2
      ? `linear-gradient(180deg, ${moodHexes[0]} 0%, ${moodHexes[1]} 50%, ${
          moodHexes[2] ?? moodHexes[1]
        } 100%)`
      : null;

  return (
    <div className="relative min-h-screen pb-8">
      {/* Lightweight Three.js floating pastel 3D canvas */}
      <ThreeBackground />

      {/* Whole-site mood tint from the Mood Garden */}
      {moodTint && (
        <div
          aria-hidden="true"
          data-mood={activeMood?.id}
          className="pointer-events-none fixed inset-0 z-0 opacity-60 transition-opacity duration-700"
          style={{ backgroundImage: moodTint }}
        />
      )}

      {/* Sticky Pastel Navigation */}
      <Navigation
        activeSection={activeNav}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNavigate={handleNavigate}
        onDiscoverBow={handleDiscoverBow}
      />

      <main className="relative z-10">
        {/* Section A: Welcome Hero */}
        <WelcomeHero
          onEnterWonderland={() => {
            setActiveNav('games');
            scrollToElement('games');
          }}
          onDiscoverStar={handleDiscoverStar}
          starDiscovered={progress.discoveredEggs.includes('imp-chej-star')}
        />

        {/* Section B: Activity Dashboard */}
        <ActivityDashboard
          activeActivity={activeActivity}
          visitedActivities={progress.visitedActivities}
          onSelectActivity={handleSelectActivity}
        />

        {/* Section C: Interactive Activity Stage */}
        <section
          id="activity-stage"
          className="mx-auto w-full max-w-6xl scroll-mt-24 px-3 py-6 sm:px-5 sm:py-8"
        >
          {/* Quick Activity Switcher Bar */}
          <div className="no-scrollbar mb-4 flex items-center gap-2 overflow-x-auto pb-1">
            {STAGE_TABS.map((tab) => {
              const isActive = activeActivity === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveActivity(tab.id);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 font-[var(--font-display)] text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? 'jelly-btn bg-gradient-to-r from-[#F494C0] to-[#E982B1] text-white'
                      : 'clay-pill bg-white/85 text-[#6A3F7A] hover:bg-[#FFE4ED]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div ref={stageRef}>
            {activeActivity === 'catch-chaos' && (
              <CatchTheChaos onActivityEngaged={() => markActivityEngaged('catch-chaos')} />
            )}
            {activeActivity === 'memory-match' && (
              <MemoryMatch onActivityEngaged={() => markActivityEngaged('memory-match')} />
            )}
            {activeActivity === 'chaos-wheel' && (
              <ChaosWheel onActivityEngaged={() => markActivityEngaged('chaos-wheel')} />
            )}
            {activeActivity === 'mood-garden' && (
              <MoodGarden
                onActivityEngaged={() => markActivityEngaged('mood-garden')}
                onJumpToActivity={handleSelectActivity}
                selectedMoodId={siteMoodId}
                onMoodChange={setSiteMoodId}
              />
            )}
            {activeActivity === 'virtual-cat' && (
              <VirtualCat onActivityEngaged={() => markActivityEngaged('virtual-cat')} />
            )}
            {activeActivity === 'secret-envelope' && (
              <SecretEnvelope onActivityEngaged={() => markActivityEngaged('secret-envelope')} />
            )}
          </div>
        </section>

        {/* Section D: Dedicated Pastel Christmas Celebration */}
        <ChristmasCelebration
          soundEnabled={soundEnabled}
          onEnableSound={() => setSoundEnabled(true)}
          onActivityEngaged={() => markActivityEngaged('christmas')}
        />

        {/* Section E: Hidden Surprises & Progression Unlock */}
        <SurprisesSection
          progress={progress}
          onOpenGiftBox={handleOpenGiftBox}
          onClaimSpecialCard={handleClaimSpecialCard}
        />
      </main>

      {/* Cute Pastel Footer */}
      <Footer onDiscoverSparkle={handleDiscoverSparkle} />

      {/* Garden mood badge — shows the mood that is tinting the site */}
      {activeMood && (
        <div className="fixed left-3 top-20 z-40 flex items-center gap-2 rounded-full border-2 border-white bg-white/90 px-3 py-1.5 text-xs font-bold text-[#543263] shadow-[0_8px_18px_rgba(128,82,143,0.18)]">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: moodHexes[1] ?? '#F8BBD0' }}
          />
          <span>Garden mood: {activeMood.label}</span>
          <button
            type="button"
            onClick={() => setSiteMoodId(null)}
            aria-label="Clear the garden mood tint"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F0E8FF] text-[#7A4D8A] hover:bg-[#FFE4ED]"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Easter Egg Discovery Floating Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-4 left-4 z-50 mx-auto max-w-md sm:left-auto sm:right-6"
        >
          <div className="clay-card flex items-start gap-3 rounded-3xl border-2 border-[#F8BBD0] bg-white/95 p-4 shadow-[0_18px_36px_rgba(128,82,143,0.22)]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFE4ED]">
              {toast.kind === 'bow' && <KawaiiBow className="h-7 w-9" />}
              {toast.kind === 'star' && <KawaiiStar className="h-8 w-8" />}
              {toast.kind === 'sparkle' && <KawaiiSparkle className="h-8 w-8" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#C44D8A]">
                <Sparkles className="h-3 w-3" />
                <span>{toast.title}</span>
              </div>
              <p className="mt-0.5 text-sm font-bold leading-snug text-[#543263]">
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss surprise message"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F0E8FF] text-[#7A4D8A] hover:bg-[#FFE4ED]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
