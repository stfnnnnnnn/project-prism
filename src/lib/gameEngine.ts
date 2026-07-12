import { gameScenarios } from '@/data/scenarios';
import { chapters } from '@/data/chapters';
import { ScenarioNode } from '@/types/scenario';

export type GamePhase = 'intro' | 'creation' | 'playing' | 'chapterDebrief' | 'chapterTransition' | 'summary';

export const START_NODE_ID = chapters[0].startNodeId;

export function getNode(nodeId: string): ScenarioNode {
  const node = gameScenarios[nodeId];
  if (!node) throw new Error(`Unknown scenario node: ${nodeId}`);
  return node;
}

export function getChapterIndex(chapterId: string): number {
  return chapters.findIndex((c) => c.id === chapterId);
}
