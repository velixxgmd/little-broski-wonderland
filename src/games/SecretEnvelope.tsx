import React, { useState } from 'react';
import { MailOpen, Sparkles, RefreshCw, X } from 'lucide-react';
import { ENVELOPE_MESSAGES } from '@/data/wonderlandData';
import type { EnvelopeMessage, EnvelopeMessageQueue } from '@/types/wonderland';
import {
  createShuffledQueue,
  drawNextEnvelopeMessage,
  isValidEnvelopeQueue,
} from '@/utils/shuffleBag';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';
import { soundEngine } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';
import {
  KawaiiBow,
  KawaiiFlower,
  KawaiiHeart,
  KawaiiSparkle,
} from '@/components/KawaiiIllustrations';

interface SecretEnvelopeProps {
  onActivityEngaged: () => void;
}

const VALID_IDS = new Set(ENVELOPE_MESSAGES.map((m) => m.id));

function loadInitialQueue(): EnvelopeMessageQueue {
  const fallback: EnvelopeMessageQueue = {
    queue: createShuffledQueue(ENVELOPE_MESSAGES, null),
    index: 0,
    lastShownId: null,
    revealedIds: [],
    totalOpens: 0,
  };
  return safeReadStorage<EnvelopeMessageQueue>('secret_envelope_queue', fallback, (val) =>
    isValidEnvelopeQueue(val, VALID_IDS),
  );
}

const SecretEnvelope: React.FC<SecretEnvelopeProps> = ({ onActivityEngaged }) => {
  const [queueState, setQueueState] = useState<EnvelopeMessageQueue>(() => loadInitialQueue());
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentMessage, setCurrentMessage] = useState<EnvelopeMessage | null>(null);
  const [cyclePosition, setCyclePosition] = useState<number>(0);

  const openAndDraw = () => {
    onActivityEngaged();
    const { message, nextState, positionInCycle } = drawNextEnvelopeMessage(
      queueState,
      ENVELOPE_MESSAGES,
    );
    setQueueState(nextState);
    safeWriteStorage('secret_envelope_queue', nextState);
    setCurrentMessage(message);
    setCyclePosition(positionInCycle);
    setIsOpen(true);
    soundEngine.playEnvelopeOpen();

    if (message.isRare) {
      triggerConfetti({
        count: 60,
        originX: 0.5,
        originY: 0.45,
        palette: ['#FFE08A', '#F8BBD0', '#DCCBFF', '#FFFFFF', '#E982B1'],
      });
    }
  };

  const handleClose = () => {
    soundEngine.playClick();
    setIsOpen(false);
  };

  return (
    <div className="clay-card relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFE4ED]/92 via-[#F4EBFF]/92 to-[#FFF5DF]/92 p-5 sm:p-8">
      {/* Decorative corner flowers */}
      <KawaiiFlower className="pointer-events-none absolute left-4 top-4 h-9 w-9 opacity-80 animate-sway" />
      <KawaiiSparkle className="pointer-events-none absolute right-5 top-5 h-8 w-8 opacity-85 animate-twinkle" />

      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1 text-xs font-extrabold text-[#C44D8A] shadow-sm">
          <MailOpen className="h-3.5 w-3.5" />
          <span>{queueState.revealedIds.length} of {ENVELOPE_MESSAGES.length} Notes Discovered</span>
        </div>
        <h3 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[#543263] sm:text-3xl">
          A tiny letter for you, Broski ♡
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#7A4D8A]">
          There&apos;s a little surprise waiting inside. Open whenever you&apos;re curious!
        </p>
      </div>

      {/* 3D Interactive Envelope Stage */}
      <div className="mt-8 flex flex-col items-center justify-center">
        <div className="perspective-1000 relative flex w-full max-w-md flex-col items-center">
          {/* Rising Letter Card */}
          <div
            className={`w-full transition-all duration-500 ease-out ${
              isOpen
                ? 'pointer-events-auto mb-5 translate-y-0 scale-100 opacity-100'
                : 'pointer-events-none -mb-24 translate-y-12 scale-90 opacity-0'
            }`}
          >
            {currentMessage && (
              <div
                className={`paper-texture relative rounded-3xl border-2 p-6 text-center shadow-[0_18px_36px_rgba(128,82,143,0.18)] ${
                  currentMessage.isRare
                    ? 'border-[#F2C36B] ring-4 ring-[#FFE8A3]/60'
                    : 'border-white'
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${
                      currentMessage.isRare
                        ? 'bg-[#FFF0B8] text-[#7A520B]'
                        : 'bg-[#FFE4ED] text-[#7B4B8B]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {currentMessage.isRare ? `Rare Note · ${currentMessage.tag}` : currentMessage.tag}
                    </span>
                  </span>
                  <span className="text-xs font-extrabold text-[#9A6DA8]">
                    Note #{cyclePosition} / {ENVELOPE_MESSAGES.length}
                  </span>
                </div>

                <p className="font-[var(--font-body)] text-base font-bold leading-relaxed text-[#543263] sm:text-lg">
                  &ldquo;{currentMessage.text}&rdquo;
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={openAndDraw}
                    className="jelly-btn inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-5 py-2.5 font-[var(--font-display)] text-sm font-semibold text-white"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>Next Surprise</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="jelly-btn-soft inline-flex items-center gap-1.5 rounded-full bg-[#F0E8FF] px-4 py-2.5 font-[var(--font-display)] text-sm font-semibold text-[#6A3F7A]"
                  >
                    <X className="h-4 w-4" />
                    <span>Close Letter</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Layered 3D Envelope */}
          <button
            type="button"
            onClick={openAndDraw}
            aria-label={isOpen ? 'Draw next secret letter' : 'Open secret pastel envelope'}
            className={`group relative h-52 w-full max-w-sm cursor-pointer rounded-3xl transition-transform duration-300 ${
              isOpen ? 'scale-95 opacity-90 hover:scale-100' : 'hover:-translate-y-2'
            }`}
          >
            {/* Back envelope body */}
            <div className="absolute inset-0 rounded-3xl border-2 border-white bg-gradient-to-br from-[#F8C4DB] via-[#EBD6FF] to-[#FFE2EE] shadow-[0_18px_36px_rgba(128,82,143,0.18)]" />

            {/* Top 3D Flap */}
            <div
              style={{
                transformOrigin: 'top center',
                transform: isOpen ? 'rotateX(175deg)' : 'rotateX(0deg)',
              }}
              className="absolute inset-x-0 top-0 z-20 h-28 transition-transform duration-500 ease-in-out"
            >
              <svg viewBox="0 0 360 120" className="h-full w-full drop-shadow-sm" preserveAspectRatio="none">
                <path
                  d="M6 4 H354 L180 112 Z"
                  fill="url(#envFlapGrad)"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="envFlapGrad" x1="0" y1="0" x2="360" y2="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFD8EA" />
                    <stop offset="100%" stopColor="#E9C7FF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Front lower pocket folds */}
            <svg
              viewBox="0 0 360 210"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full rounded-3xl"
              preserveAspectRatio="none"
            >
              <path d="M0 210 L180 96 L360 210 Z" fill="#FFF2F8" opacity="0.92" />
              <path d="M0 0 L150 105 L0 210 Z" fill="#FFE6F2" opacity="0.7" />
              <path d="M360 0 L210 105 L360 210 Z" fill="#F2E4FF" opacity="0.7" />
            </svg>

            {/* Heart Wax Seal + Satin Bow */}
            <div
              className={`absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${
                isOpen ? 'translate-y-6 scale-90' : 'group-hover:scale-110'
              }`}
            >
              <div className="relative flex flex-col items-center">
                <KawaiiBow className="-mb-3 h-11 w-14 drop-shadow-md" />
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F494C0] to-[#D65A99] shadow-md">
                  <KawaiiHeart className="h-7 w-7" />
                </div>
              </div>
            </div>

            {/* Click prompt */}
            {!isOpen && (
              <div className="clay-pill absolute -bottom-4 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#C44D8A]">
                Tap to open a new note ♡
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecretEnvelope;
