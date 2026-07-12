import { BadgeKey } from '@/types/badge';

export interface DebriefCopy {
  whatHappened: string;
  whyItMatters: string;
  thinkAboutIt: string;
}

export const DEBRIEFS: Record<string, Record<BadgeKey, DebriefCopy>> = {
  // ───────────────────────── Chapter 1 — Playground ─────────────────────────
  // Exact copy from the storyboard's Debrief Overlay section.
  playground: {
    equality_champion: {
      whatHappened:
        "You told Clark it was okay to cry, and you spoke up when Mary was told she'd get hurt just because Clark did. You also told Miss Lea that the way she talks to kids isn't fair.",
      whyItMatters:
        "Clark and Mary were both being told how to act just because of whether they're a boy or a girl, not because of who they actually are. When you spoke up both times, you helped them feel heard instead of judged.",
      thinkAboutIt: "Has anyone ever told you that you can't do something just because of your gender? What did that feel like?",
    },
    voice_for_change: {
      whatHappened:
        "You pushed back both times Clark and Mary were treated unfairly, sometimes by asking questions, sometimes by speaking up directly.",
      whyItMatters:
        "There's more than one way to challenge something that feels unfair. Asking \"why\" and saying \"that's not right\" both help. They just sound different.",
      thinkAboutIt: "Which felt easier for you, asking a question or saying what you believed directly? Why do you think that is?",
    },
    growing_ally: {
      whatHappened: "You stood up for one of your friends, but went along with what Miss Lea said the other time.",
      whyItMatters:
        "That's completely normal. Sometimes it's easier to speak up in one moment than another, especially with an adult. Noticing that difference is actually the first step to doing it more often.",
      thinkAboutIt: "In the moment you didn't speak up, what do you think stopped you? What might help next time?",
    },
    curious_mind: {
      whatHappened: "Instead of agreeing or disagreeing right away, you asked \"why\" when Clark and Mary were told how to act.",
      whyItMatters:
        "Asking questions is a great way to figure out if something is actually fair. You don't have to have all the answers right away to notice something feels off.",
      thinkAboutIt: "What made you curious about what Miss Lea said? What do you think the answer to your question really is?",
    },
    quiet_observer: {
      whatHappened: "Both times, you agreed with what Miss Lea said, that Clark shouldn't cry, and that Mary would get hurt.",
      whyItMatters:
        "A lot of us have heard things like this so often that they can feel true, even when they're not really about what Clark and Mary can actually do.",
      thinkAboutIt: "Have you heard \"boys don't cry\" or \"girls will get hurt\" before? Where do you think ideas like that come from?",
    },
  },

  // ───────────────────────── Chapter 2 — Classroom ─────────────────────────
  classroom: {
    equality_champion: {
      whatHappened:
        "You said jobs shouldn't be picked by \"boy things\" or \"girl things,\" and when Mia admitted she wanted to build too, you made sure everyone got to try a bit of everything.",
      whyItMatters:
        "Mia and Jake were both being boxed into roles based on their gender instead of what they actually wanted to do. Speaking up both times helped the whole group work more fairly.",
      thinkAboutIt: "Has a job or task ever been given to you — or taken away from you — because of your gender instead of what you're good at?",
    },
    voice_for_change: {
      whatHappened:
        "You pushed back on the job assignments both times — sometimes by asking questions, sometimes by saying directly that it wasn't fair.",
      whyItMatters:
        "Whether you ask \"why does it have to be that way?\" or say \"let's do it differently,\" both are ways of standing up for a fairer group project.",
      thinkAboutIt: "Which was easier for you here — asking a question or saying what you thought directly?",
    },
    growing_ally: {
      whatHappened: "You spoke up about how the group divided the jobs, but went along with keeping things as they were the second time.",
      whyItMatters:
        "It's normal to feel more confident speaking up in one moment than another. Noticing when you stayed quiet is the first step to doing it differently next time.",
      thinkAboutIt: "What made the second moment feel harder to speak up in?",
    },
    curious_mind: {
      whatHappened: "Instead of agreeing or objecting right away, you asked why the jobs had to be split by \"boy stuff\" and \"girl stuff.\"",
      whyItMatters: "Asking questions is a great way to figure out whether a rule everyone just accepts actually makes sense.",
      thinkAboutIt: "What do you think the real answer to your question is — does building or designing really belong to just one gender?",
    },
    quiet_observer: {
      whatHappened: "Both times, you went along with splitting the jobs by \"boy things\" and \"girl things.\"",
      whyItMatters:
        "It's easy to go along with how things are \"usually\" done, even when it quietly leaves people out of things they'd actually enjoy or be good at.",
      thinkAboutIt: "Have you ever been told a job or hobby was \"for boys\" or \"for girls\"? Was that actually true?",
    },
  },

  // ───────────────────────── Chapter 3 — Cafeteria ─────────────────────────
  cafeteria: {
    equality_champion: {
      whatHappened:
        "You told Jake that pink doesn't have a gender, and when Mia got teased for her superhero backpack, you spoke up for her too.",
      whyItMatters:
        "Jake and Mia were both being told that ordinary things — a color, a favorite hero — somehow belong to just one gender. Speaking up both times helped them feel free to like what they actually like.",
      thinkAboutIt: "Has something you liked ever been called a \"boy thing\" or a \"girl thing\"? Did that change how you felt about it?",
    },
    voice_for_change: {
      whatHappened:
        "You pushed back both times someone tried to gender an ordinary object, sometimes by asking questions, sometimes by saying it directly.",
      whyItMatters:
        "A color or a favorite superhero doesn't actually belong to anyone's gender. Asking \"why\" and saying \"that's not true\" both help other people notice that too.",
      thinkAboutIt: "Which felt more natural to you here — asking a question, or saying what you believed directly?",
    },
    growing_ally: {
      whatHappened: "You stood up for Jake about his lunchbox, but went along with the teasing when it was Mia's turn.",
      whyItMatters:
        "It's normal to feel braver in one moment than another. Noticing the moment you went quiet is the first step to speaking up again next time.",
      thinkAboutIt: "What felt different about the second moment that made it harder to speak up?",
    },
    curious_mind: {
      whatHappened: "Instead of agreeing or disagreeing right away, you asked why a color or a favorite hero would belong to just one gender.",
      whyItMatters: "Asking questions is a great way to notice when a \"rule\" about boys and girls doesn't actually hold up.",
      thinkAboutIt: "What do you think the real answer to your question is — do colors or superheroes actually belong to anyone?",
    },
    quiet_observer: {
      whatHappened: "Both times, you agreed that a pink lunchbox and a superhero backpack were \"weird\" for a boy and a girl to have.",
      whyItMatters:
        "It's easy to repeat ideas about \"boy things\" and \"girl things\" without realizing that colors and favorite characters don't actually belong to anyone.",
      thinkAboutIt: "Have you ever been told something you liked was \"for boys\" or \"for girls\"? Was that actually true?",
    },
  },
};
