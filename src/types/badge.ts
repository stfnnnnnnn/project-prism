export type BadgeKey = 'quiet_observer' | 'curious_mind' | 'growing_ally' | 'voice_for_change' | 'equality_champion';

export interface BadgeInfo {
  key: BadgeKey;
  label: string;
  /** Higher = stronger response. Used to pick the standout badge across chapters. */
  priority: number;
  gradient: string;
}
