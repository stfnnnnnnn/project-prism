"use client";

import { useState } from 'react';
import { gameScenarios } from '@/data/scenarios';
import { characters } from '@/data/characters';
import { avatarOptions } from '@/data/avatars';
import { chapters } from '@/data/chapters';
import { BADGES } from '@/data/badges';
import { DEBRIEFS } from '@/data/debriefs';
import { ChapterResult, computeChapterResult, computeOverallSummary, getThirdInteractionNodeId } from '@/lib/scoring';
import { playSuccessSound } from '@/lib/helpers';
import { START_NODE_ID, GamePhase } from '@/lib/gameEngine';
import { Player } from '@/types/player';
import { ChoiceTier } from '@/types/choice';
import IntroScreen from '@/components/IntroScreen';
import CharacterCreation from '@/components/CharacterCreation';
import ScenarioScene from '@/components/ScenarioScene';
import ChapterDebrief from '@/components/ChapterDebrief';
import ChapterTransition from '@/components/ChapterTransition';
import EndScreen from '@/components/EndScreen';

export default function GameHome() {
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [player, setPlayer] = useState<Player | null>(null);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [currentNodeId, setCurrentNodeId] = useState(START_NODE_ID);
  const [pendingTier1, setPendingTier1] = useState<ChoiceTier | null>(null);
  const [chapterResults, setChapterResults] = useState<ChapterResult[]>([]);

  const resetPlaythrough = () => {
    setChapterIndex(0);
    setCurrentNodeId(chapters[0].startNodeId);
    setPendingTier1(null);
    setChapterResults([]);
  };

  const handleAdvance = (nextNodeId: string, tier?: ChoiceTier) => {
    if (nextNodeId === '__debrief__') {
      setPhase('chapterDebrief');
      return;
    }

    const currentNode = gameScenarios[currentNodeId];

    if (tier && currentNode.interaction === 1) {
      setPendingTier1(tier);
      setCurrentNodeId(nextNodeId);
      return;
    }

    if (tier && currentNode.interaction === 2 && pendingTier1) {
      const result = computeChapterResult(currentNode.chapterId, pendingTier1, tier);
      setChapterResults((prev) => [...prev, result]);

      const thirdNodeId = getThirdInteractionNodeId(currentNode.chapterId, pendingTier1, tier);
      setPendingTier1(null);

      if (thirdNodeId) {
        setCurrentNodeId(thirdNodeId);
      } else {
        setPhase('chapterDebrief');
      }
      return;
    }

    setCurrentNodeId(nextNodeId);
  };

  const handleChapterDebriefContinue = () => {
    const nextIndex = chapterIndex + 1;
    if (nextIndex >= chapters.length) {
      playSuccessSound();
      setPhase('summary');
    } else {
      setPhase('chapterTransition');
    }
  };

  const handleChapterTransitionContinue = () => {
    const nextIndex = chapterIndex + 1;
    setChapterIndex(nextIndex);
    setCurrentNodeId(chapters[nextIndex].startNodeId);
    setPhase('playing');
  };

  const handleRestart = () => {
    resetPlaythrough();
    setPhase('playing');
  };

  const handleNewCharacter = () => {
    resetPlaythrough();
    setPlayer(null);
    setPhase('creation');
  };

  if (phase === 'intro') {
    return <IntroScreen onStart={() => setPhase('creation')} />;
  }

  if (phase === 'creation') {
    return (
      <CharacterCreation
        onComplete={(p) => {
          setPlayer(p);
          setPhase('playing');
        }}
      />
    );
  }

  if (!player) {
    // Safety net: shouldn't happen since creation always sets a player first.
    return <IntroScreen onStart={() => setPhase('creation')} />;
  }

  if (phase === 'chapterDebrief') {
    const result = chapterResults[chapterResults.length - 1];
    return (
      <ChapterDebrief
        chapterId={result.chapterId}
        badgeKey={result.badgeKey}
        stars={result.stars}
        copy={DEBRIEFS[result.chapterId][result.badgeKey]}
        onContinue={handleChapterDebriefContinue}
      />
    );
  }

  if (phase === 'chapterTransition') {
    const nextChapter = chapters[chapterIndex + 1];
    return (
      <ChapterTransition
        chapterNumber={chapterIndex + 2}
        totalChapters={chapters.length}
        title={nextChapter.title}
        location={nextChapter.location}
        onContinue={handleChapterTransitionContinue}
      />
    );
  }

  if (phase === 'summary') {
    const { stars, badge } = computeOverallSummary(chapterResults);
    const chapterSummaries = chapterResults.map((r) => ({
      title: chapters.find((c) => c.id === r.chapterId)!.title,
      badge: BADGES[r.badgeKey],
      stars: r.stars,
    }));
    return (
      <EndScreen
        overallStars={stars}
        overallBadge={badge}
        chapterSummaries={chapterSummaries}
        player={player}
        onRestart={handleRestart}
        onNewCharacter={handleNewCharacter}
      />
    );
  }

  const node = gameScenarios[currentNodeId];
  const character = characters[node.characterId];
  const chapter = chapters[chapterIndex];
  const avatar = avatarOptions.find((a) => a.id === player.avatarId) ?? avatarOptions[0];

  return (
    <ScenarioScene
      key={node.id}
      node={node}
      character={character}
      player={player}
      avatarUrl={avatar.imageUrl}
      backgroundUrl={chapter.backgroundUrl}
      chapterIndex={chapterIndex}
      totalChapters={chapters.length}
      chapterTitle={chapter.title}
      onAdvance={handleAdvance}
    />
  );
}
