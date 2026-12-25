export type ActivityId =
  | 'catch-chaos'
  | 'memory-match'
  | 'chaos-wheel'
  | 'mood-garden'
  | 'virtual-cat'
  | 'secret-envelope'
  | 'christmas';

export type GameState = 'idle' | 'playing' | 'paused' | 'finished';

export interface GameScore {
  current: number;
  best: number;
  lastUpdated: number;
}

export type ChaosItemType = 'heart' | 'star' | 'flower' | 'bow' | 'cloud' | 'sparkle';

export interface ChaosItem {
  id: string;
  type: ChaosItemType;
  points: number;
  x: number; // percentage 8-88
  y: number; // percentage 12-82
  scale: number;
  driftDelay: number;
  createdAt: number;
}

export type MemorySymbolId =
  | 'bow'
  | 'flower'
  | 'heart'
  | 'star'
  | 'kitty'
  | 'cupcake'
  | 'cloud'
  | 'butterfly';

export interface MemoryCard {
  id: string;
  symbol: MemorySymbolId;
  label: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface MemoryBestResult {
  bestMoves: number;
  bestTimeSec: number;
}

export type MoodId =
  | 'happy'
  | 'excited'
  | 'tired'
  | 'bored'
  | 'sad'
  | 'stressed'
  | 'calm'
  | 'silly';

export interface MoodOption {
  id: MoodId;
  label: string;
  message: string;
  gardenNote: string;
  skyGradient: string;
  accentBg: string;
  particleType: 'sunbeams' | 'stars' | 'clouds' | 'sparkles' | 'raindrops' | 'leaves' | 'petals' | 'hearts';
  suggestedActivity?: ActivityId;
  suggestedLabel?: string;
}

export type WheelCategory =
  | 'compliment'
  | 'challenge'
  | 'surprise'
  | 'question'
  | 'fact'
  | 'wholesome'
  | 'starter'
  | 'task';

export interface WheelPrize {
  id: WheelCategory;
  label: string;
  shortLabel: string;
  color: string;
  textColor: string;
  prompts: string[];
}

export interface EnvelopeMessage {
  id: string;
  text: string;
  tag: string;
  isRare?: boolean;
}

export interface EnvelopeMessageQueue {
  queue: string[];
  index: number;
  lastShownId: string | null;
  revealedIds: string[];
  totalOpens: number;
}

export type CatExpression = 'happy' | 'excited' | 'loving' | 'eating' | 'sleepy' | 'winking';
export type CatAction = 'pet' | 'play' | 'feed' | 'rest';

export interface CatState {
  happiness: number;
  energy: number;
  fullness: number;
  expression: CatExpression;
  lastMessage: string;
  totalInteractions: number;
}

export interface SoundSettings {
  enabled: boolean;
  christmasMusicEnabled: boolean;
}

export type HiddenEasterEggId = 'hidden-bow' | 'imp-chej-star' | 'secret-sparkle' | 'surprise-gift';

export interface SurpriseProgress {
  visitedActivities: ActivityId[];
  discoveredEggs: HiddenEasterEggId[];
  giftOpened: boolean;
  specialCardClaimed: boolean;
}

export interface ChristmasOrnament {
  id: string;
  x: number;
  y: number;
  color: 'pink' | 'lavender' | 'gold' | 'mint' | 'blue';
  title: string;
  wish: string;
}

export interface ChristmasMemorySlot {
  id: string;
  title: string;
  caption: string;
  tint: string;
}

export interface UserPreferences {
  sound: SoundSettings;
}
