"use client";

import { useEffect, useState } from 'react';
import { Character } from '@/types/character';
import { Player } from '@/types/player';
import { ScenarioNode } from '@/types/scenario';
import { ChoiceTier } from '@/types/choice';
import { personalize, playClickSound } from '@/lib/helpers';
import { useTypewriter } from '@/lib/useTypewriter';
import { useIsDesktop } from '@/lib/useIsDesktop';
import DialogueBox from './DialogueBox';
import ChoiceButton from './ChoiceButton';
import FeedbackBanner from './FeedbackBanner';
import CharacterCard from './CharacterCard';
import ProgressBar from './ProgressBar';

interface ScenarioSceneProps {
  node: ScenarioNode;
  character: Character;
  player: Player;
  avatarUrl: string;
  backgroundUrl: string;
  chapterIndex: number;
  totalChapters: number;
  chapterTitle: string;
  onAdvance: (nextNodeId: string, tier?: ChoiceTier) => void;
}

const POSITION_CLASS: Record<'left' | 'center', string> = {
  left: 'left-[3%] lg:left-[8%]',
  center: 'left-1/2 -translate-x-1/2',
};

export default function ScenarioScene({
  node,
  character,
  player,
  avatarUrl,
  backgroundUrl,
  chapterIndex,
  totalChapters,
  chapterTitle,
  onAdvance,
}: ScenarioSceneProps) {
  const dialogueText = personalize(node.dialogue, player.name);
  const { displayed, done, skip } = useTypewriter(dialogueText);
  const [optionsVisible, setOptionsVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const isDesktop = useIsDesktop();

  // Desktop reveals choices hands-free a beat after typing finishes. Mobile has
  // no such auto-reveal — the arrow button is the only thing that shows choices there.
  useEffect(() => {
    if (!done || !isDesktop) return;
    const t = setTimeout(() => setOptionsVisible(true), 500);
    return () => clearTimeout(t);
  }, [done, isDesktop]);

  const isDecision = node.choices.length >= 2;
  const isBridge = node.choices.length === 1;
  const selectedChoice = selectedIndex !== null ? node.choices[selectedIndex] : null;
  const choosing = (isDecision || isBridge) && optionsVisible && !selectedChoice;

  const handleDialogueClick = () => {
    if (!done) skip();
  };

  // Mobile-only "Next" button: only appears once the line has fully typed out,
  // and only tapping it reveals the choices — never automatic.
  const showContinueButton = (isDecision || isBridge) && !selectedChoice && !optionsVisible && done;
  const handleContinueToChoices = () => {
    playClickSound();
    setOptionsVisible(true);
  };

  const handleChoiceClick = (idx: number) => {
    playClickSound();
    setSelectedIndex(idx);
  };

  const handleBannerContinue = () => {
    if (!selectedChoice) return;
    onAdvance(selectedChoice.nextScenarioId, isDecision ? selectedChoice.tier : undefined);
  };

  const handleBridgeClick = () => {
    playClickSound();
    onAdvance(node.choices[0].nextScenarioId);
  };

  const choiceButtons = node.choices.map((choice, idx) => (
    <ChoiceButton
      key={choice.id}
      index={idx}
      text={personalize(choice.text, player.name)}
      onClick={() => (isBridge ? handleBridgeClick() : handleChoiceClick(idx))}
    />
  ));

  return (
    <div className="fixed inset-0 overflow-hidden bg-slate-900">
      <img src={backgroundUrl} alt="" className="animate-bg-kenburns absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

      {!selectedChoice && (
        <div className="animate-fade-slide-in">
          <ProgressBar currentChapterIndex={chapterIndex} totalChapters={totalChapters} chapterTitle={chapterTitle} />
        </div>
      )}

      <div className="fixed top-3 right-3 sm:top-4 sm:right-5 z-30">
        <CharacterCard name={player.name} imageUrl={avatarUrl} />
      </div>

      <div
        key={`${node.id}-sprite`}
        className={`animate-slide-in-character absolute bottom-[38vh] lg:bottom-[21vh] ${POSITION_CLASS[node.position ?? 'center']}`}
      >
        <img
          src={character.imageUrl}
          alt={character.name}
          className="animate-float h-[22vh] lg:h-[48vh] w-auto drop-shadow-2xl"
        />
      </div>

      {/* Choices: a separate bottom sheet, not nested inside the dialogue box.
          Phone/tablet: full-width, replaces the dialogue box (already read); capped
          height + internal scroll so a long 3-choice stack can never grow into the character.
          Desktop (lg+): floating panel beside the character. */}
      {choosing && (
        <div className="absolute inset-x-3 bottom-3 max-h-[34vh] overflow-y-auto lg:inset-x-auto lg:right-8 lg:bottom-[23vh] lg:w-[340px] lg:max-h-none lg:overflow-visible flex flex-col gap-2.5 lg:gap-3 z-20">
          {choiceButtons}
        </div>
      )}

      <div
        onClick={handleDialogueClick}
        className={`absolute bottom-0 inset-x-0 z-10 px-3 pb-4 sm:px-6 sm:pb-6 pt-16 bg-gradient-to-t from-black/45 via-black/10 to-transparent cursor-pointer ${
          choosing ? 'hidden lg:block' : ''
        }`}
      >
        <DialogueBox
          characterName={character.name}
          displayedText={displayed}
          isTyping={!done}
          showContinue={showContinueButton}
          onContinue={handleContinueToChoices}
        />
      </div>

      {selectedChoice && isDecision && (
        <FeedbackBanner
          tier={selectedChoice.tier}
          text={personalize(selectedChoice.feedback, player.name)}
          onContinue={handleBannerContinue}
        />
      )}
    </div>
  );
}
