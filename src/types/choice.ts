export type ChoiceTier = 'negate' | 'question' | 'affirm';

export interface Choice {
  id: string;
  text: string;
  nextScenarioId: string;
  feedback: string;
  tier: ChoiceTier;
}
