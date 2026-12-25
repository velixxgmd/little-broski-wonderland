import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Trophy, Timer, Sparkles } from 'lucide-react';
import type { ChaosItem, ChaosItemType, GameScore, GameState } from '@/types/wonderland';
import {
  KawaiiBow,
  KawaiiCloud,
  KawaiiFlower,
  KawaiiHeart,
  KawaiiSparkle,
  KawaiiStar,
} from '@/components/KawaiiIllustrations';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';
import { soundEngine } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

const ROUND_SECONDS = 30;
const MAX_ITEMS_ON_BOARD = 6;

const ITEM_POOL: { type: ChaosItemType; points: number; weight: number; label: string }[] = [
  { type: 'heart', points: 10, weight: 26, label: 'Heart' },
  { type: 'flower', points: 10, weight: 22, label: 'Flower' },
  { type: 'cloud', points: 10, weight: 14, label: 'Cloud' },
  { type: 'star', points: 15, weight: 20, label: 'Star' },
  { type: 'bow', points: 20, weight: 11, label: 'Bow' },
  { type: 'sparkle', points: 25, weight: 7, label: 'Special Sparkle' },
];

interface PopBurst {
  id: string;
  x: number;
  y: number;
  points: number;
}

interface CatchTheChaosProps {
  onActivityEngaged: () => void;
}

function pickWeightedItem(): { type: ChaosItemType; points: number } {
  const totalWeight = ITEM_POOL.reduce((acc, item) => acc + item.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const item of ITEM_POOL) {
    roll -= item.weight;
    if (roll <= 0) return { type: item.type, points: item.points };
  }
  return { type: 'heart', points: 10 };
}

function createChaosItem(): ChaosItem {
  const picked = pickWeightedItem();
  return {
    id: `chaos-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: picked.type,
    points: picked.points,
    x: 10 + Math.random() * 78,
    y: 14 + Math.random() * 70,
    scale: 0.9 + Math.random() * 0.25,
    driftDelay: Math.random() * 2,
    createdAt: Date.now(),
  };
}

function renderChaosIcon(type: ChaosItemType): React.ReactNode {
  switch (type) {
    case 'heart':
      return <KawaiiHeart className="h-12 w-12 sm:h-14 sm:w-14" />;
    case 'star':
      return <KawaiiStar className="h-12 w-12 sm:h-14 sm:w-14" />;
    case 'flower':
      return <KawaiiFlower className="h-12 w-12 sm:h-14 sm:w-14" />;
    case 'bow':
      return <KawaiiBow className="h-12 w-14 sm:h-14 sm:w-16" />;
    case 'cloud':
      return <KawaiiCloud className="h-10 w-14 sm:h-12 sm:w-16" />;
    case 'sparkle':
      return <KawaiiSparkle className="h-12 w-12 sm:h-14 sm:w-14" />;
  }
}

const CatchTheChaos: React.FC<CatchTheChaosProps> = ({ onActivityEngaged }) => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = safeReadStorage<GameScore>('catch_chaos_score', {
      current: 0,
      best: 0,
      lastUpdated: 0,
    });
    return typeof saved.best === 'number' && saved.best >= 0 ? saved.best : 0;
  });
  const [timeLeft, setTimeLeft] = useState<number>(ROUND_SECONDS);
  const [items, setItems] = useState<ChaosItem[]>([]);
  const [bursts, setBursts] = useState<PopBurst[]>([]);
  const [isNewBest, setIsNewBest] = useState<boolean>(false);

  const collectedIdsRef = useRef<Set<string>>(new Set());
  const scoreRef = useRef<number>(0);
  const bestScoreRef = useRef<number>(bestScore);
  const burstTimeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    bestScoreRef.current = bestScore;
  }, [bestScore]);

  // Cleanup burst timeouts on unmount
  useEffect(() => {
    return () => {
      burstTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
      burstTimeoutsRef.current = [];
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    if (gameState !== 'playing') return;

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          setGameState('finished');
          setItems([]);

          const finalScore = scoreRef.current;
          if (finalScore > bestScoreRef.current) {
            setBestScore(finalScore);
            bestScoreRef.current = finalScore;
            setIsNewBest(true);
            safeWriteStorage<GameScore>('catch_chaos_score', {
              current: finalScore,
              best: finalScore,
              lastUpdated: Date.now(),
            });
            soundEngine.playCelebration();
            triggerConfetti({ count: 65, originX: 0.5, originY: 0.45 });
          } else {
            setIsNewBest(false);
            soundEngine.playMatch();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [gameState]);

  // Item spawner
  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawnId = window.setInterval(() => {
      setItems((prev) => {
        const now = Date.now();
        const fresh = prev.filter((item) => now - item.createdAt < 3800);
        if (fresh.length >= MAX_ITEMS_ON_BOARD) return fresh;
        return [...fresh, createChaosItem()];
      });
    }, 680);

    return () => window.clearInterval(spawnId);
  }, [gameState]);

  const startGame = useCallback(() => {
    onActivityEngaged();
    soundEngine.playClick();
    collectedIdsRef.current.clear();
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(ROUND_SECONDS);
    setIsNewBest(false);
    setBursts([]);
    setItems([createChaosItem(), createChaosItem(), createChaosItem()]);
    setGameState('playing');
  }, [onActivityEngaged]);

  const togglePause = () => {
    soundEngine.playClick();
    setGameState((prev) => (prev === 'playing' ? 'paused' : prev === 'paused' ? 'playing' : prev));
  };

  const collectItem = (item: ChaosItem) => {
    if (gameState !== 'playing') return;
    if (collectedIdsRef.current.has(item.id)) return;
    collectedIdsRef.current.add(item.id);

    soundEngine.playPop(item.points * 8);

    setScore((prev) => {
      const next = prev + item.points;
      scoreRef.current = next;
      return next;
    });

    setItems((prev) => {
      const remaining = prev.filter((x) => x.id !== item.id);
      return remaining.length < MAX_ITEMS_ON_BOARD
        ? [...remaining, createChaosItem()]
        : remaining;
    });

    const burstId = `burst-${item.id}`;
    setBursts((prev) => [...prev, { id: burstId, x: item.x, y: item.y, points: item.points }]);
    const tId = window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 750);
    burstTimeoutsRef.current.push(tId);
  };

  return (
    <div className="clay-card rounded-[2rem] bg-gradient-to-br from-[#FFF0F6]/90 via-[#F4ECFF]/90 to-[#E5F4FF]/90 p-5 sm:p-7">
      {/* Header + Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-[#C44D8A] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Mini Arcade Game</span>
          </div>
          <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-[#543263] sm:text-3xl">
            Catch the Chaos
          </h3>
          <p className="text-sm font-semibold text-[#7A4D8A]">
            Tap floating hearts (+10), stars (+15), bows (+20), and rare sparkles (+25)!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="clay-pill flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2">
            <Timer className="h-4 w-4 text-[#E982B1]" />
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#80528F]">
                Time
              </div>
              <div className="font-[var(--font-display)] text-lg font-bold leading-none text-[#543263]">
                00:{String(timeLeft).padStart(2, '0')}
              </div>
            </div>
          </div>

          <div className="clay-pill flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#A667C9]" />
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#80528F]">
                Score
              </div>
              <div className="font-[var(--font-display)] text-lg font-bold leading-none text-[#543263]">
                {score}
              </div>
            </div>
          </div>

          <div className="clay-pill flex items-center gap-2 rounded-2xl bg-[#FFF5DF] px-4 py-2">
            <Trophy className="h-4 w-4 text-[#D99B2B]" />
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A6B19]">
                Best
              </div>
              <div className="font-[var(--font-display)] text-lg font-bold leading-none text-[#543263]">
                {bestScore}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {gameState === 'idle' || gameState === 'finished' ? (
          <button
            type="button"
            onClick={startGame}
            className="jelly-btn inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-5 py-2.5 font-[var(--font-display)] text-sm font-semibold text-white"
          >
            <Play className="h-4 w-4" />
            <span>{gameState === 'finished' ? 'Play Again' : 'Start Round'}</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={togglePause}
              className="jelly-btn-soft inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-[var(--font-display)] text-sm font-semibold text-[#543263]"
            >
              {gameState === 'paused' ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              <span>{gameState === 'paused' ? 'Resume' : 'Pause'}</span>
            </button>
            <button
              type="button"
              onClick={startGame}
              className="jelly-btn-soft inline-flex items-center gap-2 rounded-full bg-[#F0E8FF] px-4 py-2.5 font-[var(--font-display)] text-sm font-semibold text-[#6A3F7A]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Restart</span>
            </button>
          </>
        )}
      </div>

      {/* Interactive Play Area */}
      <div className="relative mt-5 h-80 w-full overflow-hidden rounded-[1.75rem] border-2 border-white/90 bg-gradient-to-b from-[#DDF2FF] via-[#F2E9FF] to-[#FFE4ED] shadow-[inset_0_4px_16px_rgba(128,82,143,0.12)] sm:h-96">
        {/* Decorative background clouds */}
        <KawaiiCloud className="pointer-events-none absolute left-6 top-6 h-10 w-16 opacity-60 animate-float-drift" />
        <KawaiiCloud className="pointer-events-none absolute right-8 top-10 h-9 w-14 opacity-55 animate-float-slow" />

        {/* Spawned clickable chaos items */}
        {gameState === 'playing' &&
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                collectItem(item);
              }}
              onClick={() => collectItem(item)}
              aria-label={`Collect ${item.type} for ${item.points} points`}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                transform: `translate(-50%, -50%) scale(${item.scale})`,
                animationDelay: `${item.driftDelay}s`,
              }}
              className="absolute flex h-16 w-16 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-125 active:scale-90 animate-float-slow touch-manipulation"
            >
              {renderChaosIcon(item.type)}
            </button>
          ))}

        {/* Pop score bursts */}
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 font-[var(--font-display)] text-lg font-bold text-[#C44D8A] drop-shadow-[0_2px_0_#FFFFFF] animate-pop-score"
          >
            +{burst.points}
          </div>
        ))}

        {/* Idle overlay */}
        {gameState === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/45 p-6 text-center backdrop-blur-[2px]">
            <div className="mb-3 flex items-center gap-2">
              <KawaiiHeart className="h-10 w-10 animate-float-slow" />
              <KawaiiStar className="h-12 w-12 animate-float-slow" />
              <KawaiiBow className="h-10 w-12 animate-sway" />
            </div>
            <h4 className="font-[var(--font-display)] text-2xl font-bold text-[#543263]">
              Ready to catch some pastel chaos?
            </h4>
            <p className="mt-1 max-w-sm text-sm font-bold text-[#6E457E]">
              You have 30 seconds! Tap or click as many floating goodies as you can.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="jelly-btn mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-6 py-3 font-[var(--font-display)] text-base font-semibold text-white"
            >
              <Play className="h-4 w-4" />
              <span>Start Catching!</span>
            </button>
          </div>
        )}

        {/* Paused overlay */}
        {gameState === 'paused' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F0E8FF]/70 p-6 text-center backdrop-blur-sm">
            <h4 className="font-[var(--font-display)] text-2xl font-bold text-[#543263]">
              Chaos Paused
            </h4>
            <p className="mt-1 text-sm font-bold text-[#7A4D8A]">
              Take a tiny breather—your {timeLeft}s timer is waiting!
            </p>
            <button
              type="button"
              onClick={togglePause}
              className="jelly-btn mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-6 py-2.5 font-[var(--font-display)] text-base font-semibold text-white"
            >
              <Play className="h-4 w-4" />
              <span>Resume Game</span>
            </button>
          </div>
        )}

        {/* Results panel */}
        {gameState === 'finished' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/78 p-6 text-center backdrop-blur-sm">
            <div className="clay-card max-w-sm rounded-3xl bg-gradient-to-br from-[#FFE4ED] via-[#FFFFFF] to-[#F0E8FF] p-6">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF5DF]">
                <Trophy className="h-6 w-6 text-[#D99B2B]" />
              </div>
              {isNewBest && (
                <span className="mb-1 inline-block rounded-full bg-[#FFE08A] px-3 py-0.5 text-xs font-extrabold text-[#6E490E]">
                  New Personal Best!
                </span>
              )}
              <h4 className="font-[var(--font-display)] text-2xl font-bold text-[#543263]">
                Time&apos;s Up, Broski!
              </h4>
              <p className="mt-1 text-sm font-bold text-[#7A4D8A]">
                You collected <span className="text-lg text-[#C44D8A]">{score}</span> pastel chaos
                points!
              </p>
              <p className="mt-1 text-xs font-bold text-[#80528F]">Best Score: {bestScore}</p>
              <button
                type="button"
                onClick={startGame}
                className="jelly-btn mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-6 py-2.5 font-[var(--font-display)] text-sm font-semibold text-white"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Play Again</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CatchTheChaos;
