import { BadgeInfo, BadgeKey } from '@/types/badge';

export const BADGES: Record<BadgeKey, BadgeInfo> = {
  quiet_observer: {
    key: 'quiet_observer',
    label: 'Quiet Observer',
    priority: 1,
    gradient: 'from-slate-300 to-slate-400',
  },
  curious_mind: {
    key: 'curious_mind',
    label: 'Curious Mind',
    priority: 2,
    gradient: 'from-sky-300 to-blue-400',
  },
  growing_ally: {
    key: 'growing_ally',
    label: 'Growing Ally',
    priority: 3,
    gradient: 'from-teal-300 to-emerald-400',
  },
  voice_for_change: {
    key: 'voice_for_change',
    label: 'Voice for Change',
    priority: 4,
    gradient: 'from-amber-300 to-orange-400',
  },
  equality_champion: {
    key: 'equality_champion',
    label: 'Equality Champion',
    priority: 5,
    gradient: 'from-yellow-300 to-amber-500',
  },
};
