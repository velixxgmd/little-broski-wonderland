import React from 'react';
import {
  Home,
  Gamepad2,
  Flower2,
  Cat,
  Gift,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { KawaiiBow } from '@/components/KawaiiIllustrations';
import { soundEngine } from '@/utils/sound';

export type NavTarget = 'home' | 'games' | 'mood-garden' | 'virtual-cat' | 'christmas' | 'surprises';

interface NavigationProps {
  activeSection: NavTarget;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (target: NavTarget) => void;
  onDiscoverBow: () => void;
}

const NAV_ITEMS: { id: NavTarget; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
  { id: 'games', label: 'Games', icon: <Gamepad2 className="w-4 h-4" /> },
  { id: 'mood-garden', label: 'Mood Garden', icon: <Flower2 className="w-4 h-4" /> },
  { id: 'virtual-cat', label: 'Kitty', icon: <Cat className="w-4 h-4" /> },
  { id: 'christmas', label: 'Christmas', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'surprises', label: 'Surprises', icon: <Gift className="w-4 h-4" /> },
];

const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  soundEnabled,
  onToggleSound,
  onNavigate,
  onDiscoverBow,
}) => {
  const handleNavClick = (id: NavTarget) => {
    soundEngine.playClick();
    onNavigate(id);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-3 sm:px-5">
      <nav
        aria-label="Primary Wonderland Navigation"
        className="clay-card flex items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-5 sm:py-2.5"
      >
        {/* Brand + Hidden Bow Easter Egg */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onDiscoverBow}
            title="Psst... try clicking this little bow!"
            aria-label="Secret decorative pink bow"
            className="group relative flex h-9 w-10 items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95"
          >
            <KawaiiBow className="h-8 w-9 drop-shadow-sm transition-transform group-hover:rotate-6" />
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="hidden font-[var(--font-display)] text-base font-bold tracking-tight text-[#543263] sm:inline-block lg:text-lg"
          >
            Broski Wonderland
          </button>
        </div>

        {/* Scrollable pill items on mobile, centered row on desktop */}
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto py-0.5 sm:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-3.5 sm:text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F59CC5] to-[#E982B1] text-white shadow-[0_4px_12px_rgba(233,130,177,0.38)]'
                    : 'text-[#6A417B] hover:bg-[#FFE4ED]/80'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          aria-pressed={soundEnabled}
          title={soundEnabled ? 'Sound On — Click to mute' : 'Sound Off — Click to enable'}
          className={`clay-pill flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-3.5 ${
            soundEnabled
              ? 'bg-gradient-to-r from-[#DCCBFF] to-[#F8BBD0] text-[#543263]'
              : 'bg-white/85 text-[#80528F] hover:bg-[#F0E8FF]'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-[#C6528D]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#80528F]" />
          )}
          <span className="hidden md:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
        </button>
      </nav>
    </header>
  );
};

export default Navigation;
