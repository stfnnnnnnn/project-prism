import { Choice } from './choice';

export type CharacterPosition = 'left' | 'center';

export interface ScenarioNode {
  id: string;
  chapterId: string;
  characterId: string;
  position?: CharacterPosition;
  dialogue: string;
  choices: Choice[];
  /** Set only on real 3-choice decision nodes: which of the chapter's two interactions this is. */
  interaction?: 1 | 2;
}
