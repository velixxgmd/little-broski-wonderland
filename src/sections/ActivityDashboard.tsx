import React from 'react';
import { ChevronRight, CheckCircle2, Sparkles } from 'lucide-react';
import type { ActivityId } from '@/types/wonderland';
import {
  KawaiiBow,
  KawaiiFlower,
  KawaiiHeart,
  KawaiiKitty,
  KawaiiSparkle,
  KawaiiStar,
} from '@/components/KawaiiIllustrations';
import { soundEngine } from '@/utils/sound';

interface ActivityDashboardProps {
  activeActivity: ActivityId;
  visitedActivities: ActivityId[];
  onSelectActivity: (id: ActivityId) => void;
}

interface DashboardItem {
  id: ActivityId;
  title: string;
  description: string;
  gradient: string;
  badge: string;
  icon: React.ReactNode;
  sticker: React.ReactNode;
}

const DASHBOARD_ITEMS: DashboardItem[] = [
  {
    id: 'catch-chaos',
    title: 'Catch the Chaos',
    description: 'Tap floating stars, hearts, bows & sparkles before the 30s timer runs out!',
    gradient: 'from-[#FFE0EC] via-[#FFF0F6] to-[#FFF5DF]',
    badge: 'Arcade Game',
    icon: <KawaiiStar className="h-14 w-14 drop-shadow-sm" />,
    sticker: <KawaiiSparkle className="h-6 w-6 opacity-80" />,
  },
  {
    id: 'memory-match',
    title: 'Memory Match',
    description: 'Flip cute 3D pastel cards and match all 6 adorable pairs!',
    gradient: 'from-[#ECE2FF] via-[#F5EEFF] to-[#DDF2FF]',
    badge: 'Puzzle Game',
    icon: <KawaiiHeart className="h-14 w-14 drop-shadow-sm" />,
    sticker: <KawaiiBow className="h-6 w-7 opacity-85" />,
  },
  {
    id: 'chaos-wheel',
    title: 'Chaos Wheel',
    description: 'Give the glossy pastel wheel a spin for compliments, challenges & laughs!',
    gradient: 'from-[#FFF3CD] via-[#FFF8E3] to-[#FFE4ED]',
    badge: 'Prize Wheel',
    icon: (
      <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-sm" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#E982B1" strokeWidth="3" />
        <path d="M32 32 L32 8 A24 24 0 0 1 56 32 Z" fill="#F8BBD0" />
        <path d="M32 32 L56 32 A24 24 0 0 1 32 56 Z" fill="#DCCBFF" />
        <path d="M32 32 L32 56 A24 24 0 0 1 8 32 Z" fill="#DDF5E7" />
        <path d="M32 32 L8 32 A24 24 0 0 1 32 8 Z" fill="#FFF2C6" />
        <circle cx="32" cy="32" r="8" fill="#E982B1" stroke="#FFFFFF" strokeWidth="2.5" />
      </svg>
    ),
    sticker: <KawaiiStar className="h-6 w-6 opacity-80" />,
  },
  {
    id: 'mood-garden',
    title: 'Mood Garden',
    description: 'Tell the garden how you feel today and watch it bloom with a kind note.',
    gradient: 'from-[#DDF5E7] via-[#EDFBF2] to-[#FFF5DF]',
    badge: 'Cozy Space',
    icon: <KawaiiFlower className="h-14 w-14 drop-shadow-sm" />,
    sticker: <KawaiiHeart className="h-5 w-5 opacity-80" />,
  },
  {
    id: 'virtual-cat',
    title: 'Pet a Virtual Cat',
    description: 'Pet, play, feed, and nap with your very own fluffy pastel Wonderland kitty!',
    gradient: 'from-[#F0E8FF] via-[#FFEBF4] to-[#FFE4ED]',
    badge: 'Virtual Pet',
    icon: <KawaiiKitty expression="happy" className="h-16 w-16 drop-shadow-sm" />,
    sticker: <KawaiiHeart className="h-5 w-5 opacity-80" />,
  },
  {
    id: 'secret-envelope',
    title: 'Secret Envelope',
    description: 'Open a 3D pastel letter with 22 personalised Broski notes inside.',
    gradient: 'from-[#FFE1EE] via-[#F7EAFF] to-[#FFE4ED]',
    badge: '22 Notes',
    icon: (
      <svg viewBox="0 0 64 52" className="h-14 w-16 drop-shadow-sm" aria-hidden="true">
        <rect x="4" y="8" width="56" height="38" rx="8" fill="#FFF7FB" stroke="#E982B1" strokeWidth="2.5" />
        <path d="M6 12 L32 30 L58 12" fill="#F8BBD0" stroke="#E982B1" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="32" cy="28" r="7" fill="#E982B1" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
    ),
    sticker: <KawaiiBow className="h-6 w-7 opacity-85" />,
  },
  {
    id: 'christmas',
    title: 'Christmas Magic',
    description: 'A little festive surprise for you! Interactive pastel tree, snow & gift box.',
    gradient: 'from-[#FFE4ED] via-[#FFF5DF] to-[#DDF5E7]',
    badge: 'Special Gift',
    icon: (
      <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-sm" aria-hidden="true">
        <path d="M32 10 L46 28 H18 Z" fill="#C7ECD8" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        <path d="M32 20 L51 42 H13 Z" fill="#B6E4CC" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        <path d="M32 31 L55 54 H9 Z" fill="#A4DBBF" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="32" cy="9" r="5" fill="#FFE08A" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="28" cy="34" r="3" fill="#F8BBD0" />
        <circle cx="38" cy="44" r="3" fill="#DCCBFF" />
        <circle cx="24" cy="47" r="3" fill="#FFE08A" />
      </svg>
    ),
    sticker: <KawaiiSparkle className="h-6 w-6 opacity-90" />,
  },
];

const ActivityDashboard: React.FC<ActivityDashboardProps> = ({
  activeActivity,
  visitedActivities,
  onSelectActivity,
}) => {
  return (
    <section id="games" className="relative z-10 mx-auto w-full max-w-6xl px-3 py-6 sm:px-5 sm:py-10">
      <div className="mb-7 text-center">
        <div className="clay-pill mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#80528F]">
          <Sparkles className="h-3.5 w-3.5 text-[#E982B1]" />
          <span>Wonderland Activities</span>
        </div>
        <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#543263] sm:text-4xl">
          Pick your little adventure! ♡
        </h2>
        <p className="mt-2 text-sm font-bold text-[#7A4D8A] sm:text-base">
          There are tiny surprises hiding everywhere. Go explore!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {DASHBOARD_ITEMS.map((item) => {
          const isSelected = activeActivity === item.id;
          const isVisited = visitedActivities.includes(item.id);
          const isChristmas = item.id === 'christmas';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onSelectActivity(item.id);
              }}
              className={`group relative flex flex-col items-start rounded-3xl border-2 p-5 text-left transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(128,82,143,0.18)] ${
                isChristmas ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''
              } bg-gradient-to-br ${item.gradient} ${
                isSelected
                  ? 'border-[#E982B1] ring-4 ring-[#F8BBD0]/60 shadow-[0_14px_30px_rgba(233,130,177,0.25)]'
                  : 'border-white/90 shadow-[0_10px_24px_rgba(128,82,143,0.11),inset_0_2px_0_rgba(255,255,255,0.9)]'
              }`}
            >
              {/* Floating corner sticker */}
              <div className="pointer-events-none absolute right-4 top-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                {item.sticker}
              </div>

              {/* Top badge row */}
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-extrabold text-[#7B4B8B] shadow-sm">
                  {item.badge}
                </span>
                {isVisited && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF5E7] px-2 py-0.5 text-[11px] font-extrabold text-[#2E7D57]">
                    <CheckCircle2 className="h-3 w-3" />
                    Explored
                  </span>
                )}
              </div>

              {/* Icon */}
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),0_6px_14px_rgba(128,82,143,0.09)] transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>

              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#543263]">
                {item.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm font-semibold leading-snug text-[#6E457E]">
                {item.description}
              </p>

              <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-extrabold text-[#C44D8A] shadow-sm transition-colors group-hover:bg-[#E982B1] group-hover:text-white">
                <span>{isSelected ? 'Currently Open' : 'Open Activity'}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ActivityDashboard;
