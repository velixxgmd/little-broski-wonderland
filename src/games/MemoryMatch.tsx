import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Trophy, Clock, Layers, Sparkles } from 'lucide-react';
import type { MemoryBestResult, MemoryCard, MemorySymbolId } from '@/types/wonderland';
import {
  KawaiiBow,
  KawaiiButterfly,
  KawaiiCloud,
  KawaiiCupcake,
  KawaiiFlower,
  KawaiiHeart,
  KawaiiKitty,
  KawaiiStar,
} from '@/components/KawaiiIllustrations';
import { fisherYatesShuffle } from '@/utils/shuffleBag';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';
import { soundEngine } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

const PAIR_POOL: { symbol: MemorySymbolId; label: string; bg: string }[] = [
  { symbol: 'bow', label: 'Pink Bow', bg: 'from-[#FFE4ED] to-[#FFF0F6]' },
  { symbol: 'flower', label: 'Pastel Flower', bg: 'from-[#DDF5E7] to-[#FFF5DF]' },
  { symbol: 'heart', label: 'Sweet Heart', bg: 'from-[#FFD8E8] to-[#F0E8FF]' },
  { symbol: 'star', label: 'Sparkly Star', bg: 'from-[#FFF3CD] to-[#FFE4ED]' },
  { symbol: 'kitty', label: 'Cute Kitty', bg: 'from-[#F0E8FF] to-[#DDF2FF]' },
  { symbol: 'cupcake', label: 'Cupcake', bg: 'from-[#FFE8D2] to-[#FFE4ED]' },
  { symbol: 'cloud', label: 'Fluffy Cloud', bg: 'from-[#DDF2FF] to-[#F0E8FF]' },
  { symbol: 'butterfly', label: 'Butterfly', bg: 'from-[#ECE2FF] to-[#DDF5E7]' },
];

function buildShuffledDeck(): MemoryCard[] {
  const chosenPairs = fisherYatesShuffle(PAIR_POOL).slice(0, 6);
  const doubled = [...chosenPairs, ...chosenPairs].map((item, idx) => ({
    id: `${item.symbol}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    symbol: item.symbol,
    label: item.label,
    isFlipped: false,
    isMatched: false,
  }));
  return fisherYatesShuffle(doubled);
}

function renderSymbol(symbol: MemorySymbolId): React.ReactNode {
  switch (symbol) {
    case 'bow':
      return <KawaiiBow className="h-12 w-14 sm:h-14 sm:w-16" />;
    case 'flower':
      return <KawaiiFlower className="h-12 w-12 sm:h-14 sm:w-14" />;
    case 'heart':
      return <KawaiiHeart className="h-12 w-12 sm:h-14 sm:w-14" />;
    case 'star':
      return <KawaiiStar className="h-12 w-12 sm:h-14 sm:w-14" />;
    case 'kitty':
      return <KawaiiKitty expression="happy" className="h-14 w-14 sm:h-16 sm:w-16" />;
    case 'cupcake':
      return <KawaiiCupcake className="h-12 w-12 sm:h-14 sm:w-14" />;
    case 'cloud':
      return <KawaiiCloud className="h-10 w-14 sm:h-12 sm:w-16" />;
    case 'butterfly':
      return <KawaiiButterfly className="h-12 w-12 sm:h-14 sm:w-14" />;
  }
}

interface MemoryMatchProps {
  onActivityEngaged: () => void;
}

const MemoryMatch: React.FC<MemoryMatchProps> = ({ onActivityEngaged }) => {
  const [cards, setCards] = useState<MemoryCard[]>(() => buildShuffledDeck());
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [bestResult, setBestResult] = useState<MemoryBestResult | null>(() =>
    safeReadStorage<MemoryBestResult | null>('memory_match_best', null),
  );

  const flipBackTimerRef = useRef<number | null>(null);

  // Timer
  useEffect(() => {
    if (!isStarted || isCompleted) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isStarted, isCompleted]);

  // Cleanup pending flip-back timeout
  useEffect(() => {
    return () => {
      if (flipBackTimerRef.current !== null) {
        window.clearTimeout(flipBackTimerRef.current);
      }
    };
  }, []);

  const restartGame = useCallback(() => {
    if (flipBackTimerRef.current !== null) {
      window.clearTimeout(flipBackTimerRef.current);
      flipBackTimerRef.current = null;
    }
    soundEngine.playClick();
    setCards(buildShuffledDeck());
    setSelectedIds([]);
    setMoves(0);
    setMatchedPairs(0);
    setElapsedSec(0);
    setIsStarted(false);
    setIsCompleted(false);
    setIsLocked(false);
  }, []);

  const handleCardClick = (clicked: MemoryCard) => {
    if (isLocked || clicked.isFlipped || clicked.isMatched || isCompleted) return;

    if (!isStarted) {
      setIsStarted(true);
      onActivityEngaged();
    }

    soundEngine.playPop(80);

    const updatedCards = cards.map((c) =>
      c.id === clicked.id ? { ...c, isFlipped: true } : c,
    );
    const nextSelected = [...selectedIds, clicked.id];
    setCards(updatedCards);
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setIsLocked(true);
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      const [firstId, secondId] = nextSelected;
      const firstCard = updatedCards.find((c) => c.id === firstId);
      const secondCard = updatedCards.find((c) => c.id === secondId);

      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        soundEngine.playMatch();
        const nextMatched = matchedPairs + 1;

        setCards((prev) =>
          prev.map((c) =>
            c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c,
          ),
        );
        setMatchedPairs(nextMatched);
        setSelectedIds([]);
        setIsLocked(false);

        if (nextMatched === 6) {
          setIsCompleted(true);
          soundEngine.playCelebration();
          triggerConfetti({ count: 70, originX: 0.5, originY: 0.45 });

          setBestResult((prevBest) => {
            const isBetter =
              !prevBest ||
              nextMoves < prevBest.bestMoves ||
              (nextMoves === prevBest.bestMoves && elapsedSec < prevBest.bestTimeSec);
            if (isBetter) {
              const nextBest = { bestMoves: nextMoves, bestTimeSec: elapsedSec };
              safeWriteStorage('memory_match_best', nextBest);
              return nextBest;
            }
            return prevBest;
          });
        }
      } else {
        soundEngine.playMismatch();
        flipBackTimerRef.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c,
            ),
          );
          setSelectedIds([]);
          setIsLocked(false);
          flipBackTimerRef.current = null;
        }, 780);
      }
    }
  };

  return (
    <div className="clay-card rounded-[2rem] bg-gradient-to-br from-[#F2ECFF]/92 via-[#FFF1F7]/92 to-[#E4F4FF]/92 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-[#7B4B8B] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E982B1]" />
            <span>3D Card Puzzle</span>
          </div>
          <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-[#543263] sm:text-3xl">
            Memory Match
          </h3>
          <p className="text-sm font-semibold text-[#7A4D8A]">
            Flip two pastel cards at a time to discover all 6 matching kawaii pairs!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="clay-pill flex items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2">
            <Layers className="h-4 w-4 text-[#E982B1]" />
            <div>
              <div className="text-[10px] font-extrabold uppercase text-[#80528F]">Moves</div>
              <div className="font-[var(--font-display)] text-lg font-bold leading-none text-[#543263]">
                {moves}
              </div>
            </div>
          </div>

          <div className="clay-pill flex items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2">
            <Sparkles className="h-4 w-4 text-[#A667C9]" />
            <div>
              <div className="text-[10px] font-extrabold uppercase text-[#80528F]">Pairs</div>
              <div className="font-[var(--font-display)] text-lg font-bold leading-none text-[#543263]">
                {matchedPairs}/6
              </div>
            </div>
          </div>

          <div className="clay-pill flex items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2">
            <Clock className="h-4 w-4 text-[#6B9EC8]" />
            <div>
              <div className="text-[10px] font-extrabold uppercase text-[#80528F]">Time</div>
              <div className="font-[var(--font-display)] text-lg font-bold leading-none text-[#543263]">
                {elapsedSec}s
              </div>
            </div>
          </div>

          {bestResult && (
            <div className="clay-pill flex items-center gap-2 rounded-2xl bg-[#FFF5DF] px-3.5 py-2">
              <Trophy className="h-4 w-4 text-[#D99B2B]" />
              <div>
                <div className="text-[10px] font-extrabold uppercase text-[#9A6B19]">Best</div>
                <div className="font-[var(--font-display)] text-sm font-bold leading-none text-[#543263]">
                  {bestResult.bestMoves}m · {bestResult.bestTimeSec}s
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={restartGame}
          className="jelly-btn-soft inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-[var(--font-display)] text-sm font-semibold text-[#6A3F7A]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Shuffle &amp; Restart</span>
        </button>
      </div>

      {/* 12-Card 3D Grid */}
      <div className="relative mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
        {cards.map((card) => {
          const showFront = card.isFlipped || card.isMatched;
          const pairStyle = PAIR_POOL.find((p) => p.symbol === card.symbol)?.bg ?? 'from-[#FFE4ED] to-[#FFF5DF]';

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(card)}
              disabled={showFront || isLocked}
              aria-label={showFront ? `${card.label} card` : 'Hidden pastel memory card'}
              className="perspective-1000 group h-28 w-full cursor-pointer sm:h-36"
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                  showFront ? 'rotate-y-180' : 'group-hover:-translate-y-1'
                }`}
              >
                {/* Card Back */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-white/95 bg-gradient-to-br from-[#F8BBD0] via-[#E5CEFF] to-[#DDF2FF] shadow-[0_8px_18px_rgba(128,82,143,0.14),inset_0_2px_2px_rgba(255,255,255,0.85)]">
                  <KawaiiBow className="h-10 w-12 drop-shadow-sm" />
                  <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-white drop-shadow-sm">
                    Broski
                  </span>
                </div>

                {/* Card Front */}
                <div
                  className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 bg-gradient-to-br ${pairStyle} shadow-[0_8px_18px_rgba(128,82,143,0.14)] ${
                    card.isMatched
                      ? 'border-[#E982B1] ring-4 ring-[#F8BBD0]/60'
                      : 'border-white'
                  }`}
                >
                  <div className={card.isMatched ? 'scale-105 transition-transform' : ''}>
                    {renderSymbol(card.symbol)}
                  </div>
                  <span className="mt-1 text-[11px] font-extrabold text-[#6A3F7A]">
                    {card.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Completion Banner */}
      {isCompleted && (
        <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-3xl border-2 border-white bg-gradient-to-r from-[#FFE4ED] via-[#FFF5DF] to-[#DDF5E7] p-5 text-center sm:flex-row sm:text-left">
          <div>
            <h4 className="font-[var(--font-display)] text-2xl font-bold text-[#543263]">
              All 6 Pairs Matched! ♡
            </h4>
            <p className="text-sm font-bold text-[#7A4D8A]">
              Finished in {moves} moves and {elapsedSec} seconds—amazing memory, Broski!
            </p>
          </div>
          <button
            type="button"
            onClick={restartGame}
            className="jelly-btn inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-6 py-2.5 font-[var(--font-display)] text-sm font-semibold text-white"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MemoryMatch;
