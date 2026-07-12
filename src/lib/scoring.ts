import { BADGES } from '@/data/badges';
import { ChoiceTier } from '@/types/choice';
import { BadgeInfo, BadgeKey } from '@/types/badge';

/** NEGATE = agree with the stereotype, QUESTION = challenge through curiosity, AFFIRM = challenge directly. */
export const TIER_POINTS: Record<ChoiceTier, number> = { negate: 0, question: 1, affirm: 2 };

const STARS_BY_POINTS = [1, 2, 3, 4, 5];

export function pointsForChapter(tier1: ChoiceTier, tier2: ChoiceTier): number {
  return TIER_POINTS[tier1] + TIER_POINTS[tier2];
}

export function computeChapterStars(tier1: ChoiceTier, tier2: ChoiceTier): number {
  return STARS_BY_POINTS[pointsForChapter(tier1, tier2)];
}

const isChallenge = (t: ChoiceTier) => t !== 'negate';

/**
 * Badge is derived from the *pattern* of the two choices, not just the point total —
 * e.g. QUESTION+QUESTION (2 pts) still earns "Voice for Change" even though 2 pts on
 * its own would otherwise land in the same star tier as an AFFIRM+NEGATE combo.
 */
export function computeBadgeKey(tier1: ChoiceTier, tier2: ChoiceTier): BadgeKey {
  if (tier1 === 'affirm' && tier2 === 'affirm') return 'equality_champion';
  if (isChallenge(tier1) && isChallenge(tier2)) return 'voice_for_change';
  if (isChallenge(tier1) || isChallenge(tier2)) {
    const challengeTier = isChallenge(tier1) ? tier1 : tier2;
    return challengeTier === 'affirm' ? 'growing_ally' : 'curious_mind';
  }
  return 'quiet_observer';
}

export interface ChapterResult {
  chapterId: string;
  tier1: ChoiceTier;
  tier2: ChoiceTier;
  stars: number;
  badgeKey: BadgeKey;
}

export function computeChapterResult(chapterId: string, tier1: ChoiceTier, tier2: ChoiceTier): ChapterResult {
  return {
    chapterId,
    tier1,
    tier2,
    stars: computeChapterStars(tier1, tier2),
    badgeKey: computeBadgeKey(tier1, tier2),
  };
}

/**
 * Chapters that have a distinct "Third Interaction" narrative scene (per the storyboard)
 * shown after both decisions, before the debrief overlay — keyed by challenge/negate pattern.
 * Chapters without an entry here skip straight from interaction 2 to the debrief.
 */
const THIRD_INTERACTION_NODES: Record<string, Record<'bad' | 'neutral_a' | 'neutral_b' | 'good', string>> = {
  playground: {
    bad: 'pg_third_bad',
    neutral_a: 'pg_third_neutral_a',
    neutral_b: 'pg_third_neutral_b',
    good: 'pg_third_good',
  },
};

export function getThirdInteractionNodeId(chapterId: string, tier1: ChoiceTier, tier2: ChoiceTier): string | undefined {
  const nodes = THIRD_INTERACTION_NODES[chapterId];
  if (!nodes) return undefined;
  if (isChallenge(tier1) && isChallenge(tier2)) return nodes.good;
  if (isChallenge(tier1)) return nodes.neutral_a;
  if (isChallenge(tier2)) return nodes.neutral_b;
  return nodes.bad;
}

/** Final summary: average stars across chapters, and the single strongest badge earned. */
export function computeOverallSummary(results: ChapterResult[]): { stars: number; badge: BadgeInfo } {
  const avgStars = Math.round(results.reduce((sum, r) => sum + r.stars, 0) / results.length);
  const bestBadgeKey = results
    .map((r) => BADGES[r.badgeKey])
    .reduce((best, b) => (b.priority > best.priority ? b : best));
  return { stars: avgStars, badge: bestBadgeKey };
}
