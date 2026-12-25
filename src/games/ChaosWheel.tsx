import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCw, Sparkles, X } from 'lucide-react';
import { WHEEL_PRIZES } from '@/data/wonderlandData';
import type { WheelPrize } from '@/types/wonderland';
import { KawaiiKitty, KawaiiStar } from '@/components/KawaiiIllustrations';
import { soundEngine } from '@/utils/sound';
import { triggerConfetti } from '@/utils/confetti';

interface ChaosWheelProps {
  onActivityEngaged: () => void;
}

interface SpinResult {
  prize: WheelPrize;
  prompt: string;
}

const SEGMENT_COUNT = WHEEL_PRIZES.length; // 8
const SEGMENT_ANGLE = 360 / SEGMENT_COUNT; // 45 deg

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSegment(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

const ChaosWheel: React.FC<ChaosWheelProps> = ({ onActivityEngaged }) => {
  const wheelRef = useRef<SVGSVGElement | null>(null);
  const rotationRef = useRef<number>(0);
  const lastTickIndexRef = useRef<number>(-1);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [result, setResult] = useState<SpinResult | null>(null);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning || !wheelRef.current) return;

    onActivityEngaged();
    setIsSpinning(true);
    setResult(null);
    soundEngine.playClick();

    // Pick a truly random segment
    const chosenIndex = Math.floor(Math.random() * SEGMENT_COUNT);
    const chosenPrize = WHEEL_PRIZES[chosenIndex];
    const chosenPrompt =
      chosenPrize.prompts[Math.floor(Math.random() * chosenPrize.prompts.length)];

    // Segment i spans [i * 45, (i + 1) * 45] clockwise from 12 o'clock (0 deg).
    // When the wheel rotates clockwise by R degrees, the pointer at 0 deg points to
    // wheel-local angle (360 - (R % 360)) % 360.
    // So to land inside segment chosenIndex, we want local angle = chosenIndex * 45 + offset (10..35).
    const jitter = 10 + Math.random() * (SEGMENT_ANGLE - 20);
    const targetLocalAngle = chosenIndex * SEGMENT_ANGLE + jitter;
    const targetMod = (360 - targetLocalAngle) % 360;

    const currentMod = ((rotationRef.current % 360) + 360) % 360;
    let delta = targetMod - currentMod;
    if (delta <= 0) delta += 360;

    const extraFullTurns = (5 + Math.floor(Math.random() * 3)) * 360;
    const targetRotation = rotationRef.current + extraFullTurns + delta;

    const proxy = { angle: rotationRef.current };
    lastTickIndexRef.current = Math.floor(rotationRef.current / SEGMENT_ANGLE);

    tweenRef.current?.kill();
    tweenRef.current = gsap.to(proxy, {
      angle: targetRotation,
      duration: 4.1,
      ease: 'power4.out',
      onUpdate: () => {
        if (wheelRef.current) {
          wheelRef.current.style.transform = `rotate(${proxy.angle}deg)`;
        }
        const tickIdx = Math.floor(proxy.angle / SEGMENT_ANGLE);
        if (tickIdx !== lastTickIndexRef.current) {
          lastTickIndexRef.current = tickIdx;
          soundEngine.playSpinTick();
        }
      },
      onComplete: () => {
        rotationRef.current = targetRotation;
        setIsSpinning(false);
        setResult({ prize: chosenPrize, prompt: chosenPrompt });
        soundEngine.playCelebration();
        triggerConfetti({ count: 55, originX: 0.5, originY: 0.45 });
      },
    });
  };

  return (
    <div className="clay-card rounded-[2rem] bg-gradient-to-br from-[#FFF5DF]/92 via-[#FFE8F1]/92 to-[#F0E8FF]/92 p-5 sm:p-7">
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-[#C44D8A] shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Spin for Pastel Chaos</span>
        </div>
        <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-[#543263] sm:text-3xl">
          Chaos Wheel
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#7A4D8A]">
          Give the glossy prize wheel a spin for compliments, silly challenges, facts &amp; surprises!
        </p>
      </div>

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        {/* Wheel Container */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-7">
          {/* Top Pointer */}
          <div className="z-20 -mb-4 flex flex-col items-center" aria-hidden="true">
            <svg viewBox="0 0 40 44" className="h-11 w-10 drop-shadow-[0_6px_8px_rgba(128,82,143,0.3)]">
              <path
                d="M20 42 L6 12 C4 6 10 2 20 2 C30 2 36 6 34 12 Z"
                fill="#E982B1"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle cx="20" cy="14" r="5" fill="#FFF5DF" />
            </svg>
          </div>

          {/* Outer 3D Ring */}
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full border-[8px] border-white bg-gradient-to-br from-[#F8BBD0] via-[#DCCBFF] to-[#FFE08A] p-2 shadow-[0_18px_36px_rgba(128,82,143,0.22),inset_0_3px_8px_rgba(255,255,255,0.9)] sm:h-88 sm:w-88">
            <svg
              ref={wheelRef}
              viewBox="0 0 320 320"
              className="h-full w-full rounded-full"
              role="img"
              aria-label="Chaos Wheel with 8 pastel prize segments"
            >
              {WHEEL_PRIZES.map((prize, idx) => {
                const start = idx * SEGMENT_ANGLE;
                const end = start + SEGMENT_ANGLE;
                const mid = start + SEGMENT_ANGLE / 2;
                const labelPos = polarToCartesian(160, 160, 102, mid);
                const dotPos = polarToCartesian(160, 160, 145, mid);

                return (
                  <g key={prize.id}>
                    <path
                      d={describeSegment(160, 160, 156, start, end)}
                      fill={prize.color}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                    />
                    <circle cx={dotPos.x} cy={dotPos.y} r="4" fill="#FFFFFF" opacity="0.85" />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      fill={prize.textColor}
                      fontSize="12.5"
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${mid}, ${labelPos.x}, ${labelPos.y})`}
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {prize.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Subtle Glossy Overlay */}
            <div
              className="pointer-events-none absolute inset-3 rounded-full bg-gradient-to-b from-white/35 via-transparent to-transparent"
              aria-hidden="true"
            />

            {/* Raised Center Hub (decorative) */}
            <div
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
              aria-hidden="true"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-[5px] border-white bg-gradient-to-br from-[#FFD7E7] via-[#F7A1C8] to-[#C86CA8] shadow-[0_6px_14px_rgba(128,82,143,0.25),inset_0_2px_4px_rgba(255,255,255,0.8)] sm:h-20 sm:w-20">
                <KawaiiStar className="h-7 w-7 sm:h-9 sm:w-9" />
              </div>
            </div>
          </div>

          {/* Spin Button — always below the wheel, in normal flow */}
          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning}
            aria-label="Spin the Chaos Wheel"
            className="jelly-btn mt-6 inline-flex w-full max-w-[18rem] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F7A1C8] via-[#E982B1] to-[#C86CA8] px-8 py-3.5 font-[var(--font-display)] text-lg font-bold text-white disabled:cursor-not-allowed disabled:opacity-80"
          >
            <RotateCw className={`h-5 w-5 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Spinning...' : 'Spin!'}</span>
          </button>
        </div>

        {/* Side Mascot + Result Card */}
        <div className="flex flex-col items-center lg:col-span-5">
          {result ? (
            <div className="clay-card w-full rounded-3xl bg-white/95 p-6 text-center">
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full px-3 py-1 text-xs font-extrabold text-[#543263]"
                  style={{ backgroundColor: result.prize.color }}
                >
                  {result.prize.label}
                </span>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  aria-label="Close wheel result"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFE4ED] text-[#80528F] hover:bg-[#F8BBD0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mx-auto my-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF5DF]">
                <KawaiiStar className="h-9 w-9" />
              </div>

              <p className="font-[var(--font-body)] text-base font-bold leading-relaxed text-[#543263]">
                {result.prompt}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSpin}
                  disabled={isSpinning}
                  className="jelly-btn inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F494C0] to-[#E982B1] px-5 py-2.5 font-[var(--font-display)] text-sm font-semibold text-white"
                >
                  <RotateCw className="h-4 w-4" />
                  <span>Spin Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="jelly-btn-soft rounded-full bg-[#F0E8FF] px-4 py-2.5 font-[var(--font-display)] text-sm font-semibold text-[#6A3F7A]"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <div className="clay-card flex w-full flex-col items-center rounded-3xl bg-white/85 p-6 text-center">
              <div className="clay-pill mb-2 rounded-full bg-[#FFE4ED] px-4 py-1 text-xs font-extrabold text-[#6A3F7A]">
                {isSpinning ? 'Ooh, where will it land?!' : 'Good luck, Broski! ♡'}
              </div>
              <KawaiiKitty
                expression={isSpinning ? 'excited' : 'happy'}
                className="h-32 w-32"
              />
              <p className="mt-2 text-sm font-bold text-[#7A4D8A]">
                Tap the big pink Spin button below the wheel to get your pastel surprise!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChaosWheel;
