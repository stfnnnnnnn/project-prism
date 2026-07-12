import { ScenarioNode } from '@/types/scenario';

export const gameScenarios: Record<string, ScenarioNode> = {
  // ───────────────────────── Chapter 1 — Playground ─────────────────────────
  pg_intro: {
    id: 'pg_intro',
    chapterId: 'playground',
    characterId: 'clark',
    position: 'center',
    dialogue: "Hey {name}! My name's Clark — what's yours?",
    choices: [
      {
        id: 'c1',
        text: 'Nice to meet you!',
        nextScenarioId: 'pg_intro2',
        tier: 'affirm',
        feedback: '',
      },
    ],
  },

  pg_intro2: {
    id: 'pg_intro2',
    chapterId: 'playground',
    characterId: 'mary',
    position: 'left',
    dialogue: "I'm Mary! Wanna play with us, {name}?",
    choices: [
      {
        id: 'c1',
        text: "Sure, let's play!",
        nextScenarioId: 'pg_intro3',
        tier: 'affirm',
        feedback: '',
      },
    ],
  },

  pg_intro3: {
    id: 'pg_intro3',
    chapterId: 'playground',
    characterId: 'clark',
    position: 'center',
    dialogue: 'Duh! Race you guys to the monkey bars then!',
    choices: [
      {
        id: 'c1',
        text: "You're on!",
        nextScenarioId: 'pg_intro4',
        tier: 'affirm',
        feedback: '',
      },
    ],
  },

  pg_intro4: {
    id: 'pg_intro4',
    chapterId: 'playground',
    characterId: 'mary',
    position: 'left',
    dialogue: "Wa-wait, no fair! He's already climbing — come on, {name}, let's catch up!",
    choices: [
      {
        id: 'c1',
        text: "Let's go!",
        nextScenarioId: 'pg_intro5',
        tier: 'affirm',
        feedback: '',
      },
    ],
  },

  pg_intro5: {
    id: 'pg_intro5',
    chapterId: 'playground',
    characterId: 'clark',
    position: 'center',
    dialogue: 'Waugh?! (he loses his grip mid-climb, surprised to see you two catch up, and tumbles down)',
    choices: [
      {
        id: 'c1',
        text: 'Oh no!',
        nextScenarioId: 'pg_start',
        tier: 'affirm',
        feedback: '',
      },
    ],
  },

  pg_start: {
    id: 'pg_start',
    chapterId: 'playground',
    characterId: 'missLea',
    position: 'center',
    interaction: 1,
    dialogue:
      "Ow… Clark's knee is scraped and he's starting to tear up. Miss Lea rushes over, leans down, and tells him, \"Hey now, boys don't cry. Just walk it off and you'll be fine.\" What do you say, {name}?",
    choices: [
      {
        id: 'negate',
        text: "Yeah, don't cry. Push through the pain, you'll be fine.",
        nextScenarioId: 'pg_decision2',
        tier: 'negate',
        feedback:
          "Clark looks down at the ground, dejected — agreeing with you while stifling his tears. Mary calls you out for saying that.",
      },
      {
        id: 'affirm',
        text: "Hey, it's okay to cry. Something painful just happened to you, you need to let it out.",
        nextScenarioId: 'pg_decision2',
        tier: 'affirm',
        feedback:
          "Clark cheers up and wipes his tears. You and Mary help him up off the ground, and you all happily continue playing together.",
      },
      {
        id: 'question',
        text: "Wait… is it actually true that boys aren't supposed to cry?",
        nextScenarioId: 'pg_decision2',
        tier: 'question',
        feedback:
          "Clark pauses, unsure how to respond — no one's ever asked him that before. Mary jumps in: \"Of course not, everyone cries!\" Clark manages a small, uncertain smile, and the group helps him up.",
      },
    ],
  },

  pg_decision2: {
    id: 'pg_decision2',
    chapterId: 'playground',
    characterId: 'missLea',
    position: 'center',
    interaction: 2,
    dialogue:
      "Now Mary wants a turn on the monkey bars, but before she can start swinging, Miss Lea stops her: \"Mary…! Get down from there, young lady!\" What do you say, {name}?",
    choices: [
      {
        id: 'negate',
        text: "Yeah, yeah, listen to Miss Lea! You're gonna get hurt!!",
        nextScenarioId: '',
        tier: 'negate',
        feedback: "Mary looks annoyed and betrayed, while Miss Lea looks pleased with you.",
      },
      {
        id: 'affirm',
        text: "She'll be careful! There's no need to talk to her like that.",
        nextScenarioId: '',
        tier: 'affirm',
        feedback:
          "Mary gets on the monkey bars and crosses safely. She celebrates that she made it across just fine, and thanks you for your encouragement.",
      },
      {
        id: 'question',
        text: "Wait… why couldn't she at least try first?",
        nextScenarioId: '',
        tier: 'question',
        feedback:
          "Miss Lea hesitates, caught off guard by the question, and lets Mary get on the bars \"just this once.\" Mary succeeds, and looks back at you, surprised someone asked instead of just objecting outright.",
      },
    ],
  },

  // Third Interaction — the narrative resolution shown after both playground decisions,
  // before the chapter debrief. Which of the four plays depends on whether each of the
  // two interactions was a NEGATE or a CHALLENGE (AFFIRM/QUESTION).
  pg_third_bad: {
    id: 'pg_third_bad',
    chapterId: 'playground',
    characterId: 'clark',
    position: 'center',
    dialogue:
      "Clark leaves to get his injury checked at the clinic, disheartened by what just happened. Mary's mood is sour — she heads back inside alone.",
    choices: [{ id: 'c1', text: 'Continue', nextScenarioId: '__debrief__', tier: 'affirm', feedback: '' }],
  },

  pg_third_neutral_a: {
    id: 'pg_third_neutral_a',
    chapterId: 'playground',
    characterId: 'clark',
    position: 'center',
    dialogue: "Clark happily continues playing. But Mary's mood is sour — she heads back inside alone.",
    choices: [{ id: 'c1', text: 'Continue', nextScenarioId: '__debrief__', tier: 'affirm', feedback: '' }],
  },

  pg_third_neutral_b: {
    id: 'pg_third_neutral_b',
    chapterId: 'playground',
    characterId: 'mary',
    position: 'left',
    dialogue:
      'Mary plays on the monkey bars, but Clark looks dejected nearby, having been told to just push through his pain instead of being heard.',
    choices: [{ id: 'c1', text: 'Continue', nextScenarioId: '__debrief__', tier: 'affirm', feedback: '' }],
  },

  pg_third_good: {
    id: 'pg_third_good',
    chapterId: 'playground',
    characterId: 'missLea',
    position: 'center',
    dialogue:
      "You pull Miss Lea aside and tell her that the way she talks to kids isn't always fair. She pauses, taking it in. Meanwhile, Clark, Mary, and you continue happily playing together on the playground!",
    choices: [{ id: 'c1', text: 'Continue', nextScenarioId: '__debrief__', tier: 'affirm', feedback: '' }],
  },

  // ───────────────────────── Chapter 2 — Classroom ─────────────────────────
  cr_start: {
    id: 'cr_start',
    chapterId: 'classroom',
    characterId: 'coach',
    position: 'center',
    interaction: 1,
    dialogue:
      "Alright team, time for your group project! Jake just said, \"Mia should do the poster since girls are neater, and I'll build the model since boys are better at building.\" What do you say, {name}?",
    choices: [
      {
        id: 'negate',
        text: 'Okay sure, sounds fine.',
        nextScenarioId: 'cr_decision2',
        tier: 'negate',
        feedback:
          "Going along with it keeps things easy for now, but it quietly tells everyone that jobs really do belong to \"boys\" or \"girls.\" Mia stays quiet, even though she looks unsure.",
      },
      {
        id: 'affirm',
        text: "Let's pick jobs based on what we like doing, not boy or girl stuff.",
        nextScenarioId: 'cr_decision2',
        tier: 'affirm',
        feedback:
          "Great call! Splitting jobs by \"boy things\" and \"girl things\" leaves people out of things they might actually be great at. Mia's face lights up a little.",
      },
      {
        id: 'question',
        text: "Wait… why does building have to be a \"boy\" job?",
        nextScenarioId: 'cr_decision2',
        tier: 'question',
        feedback:
          "Jake pauses, unsure how to answer — he'd just repeated what he'd always heard. Mia jumps in: \"Yeah, actually… I kind of wanted to try building too.\"",
      },
    ],
  },

  cr_decision2: {
    id: 'cr_decision2',
    chapterId: 'classroom',
    characterId: 'mia',
    position: 'left',
    interaction: 2,
    dialogue:
      "I'd love to help build the model, and maybe Jake could help design part of the poster too? What do you think, {name}?",
    choices: [
      {
        id: 'negate',
        text: "Let's just keep it the way Jake said — it's easier.",
        nextScenarioId: '',
        tier: 'negate',
        feedback: "Mia's shoulders drop a little. She goes along with it, but you can tell she's disappointed.",
      },
      {
        id: 'affirm',
        text: "Let's mix it up — everyone tries a bit of everything!",
        nextScenarioId: '',
        tier: 'affirm',
        feedback:
          "That's teamwork! When everyone gets to try different jobs, the whole group learns more and nobody feels boxed in.",
      },
      {
        id: 'question',
        text: 'Wait, why not let everyone try whatever job sounds fun to them?',
        nextScenarioId: '',
        tier: 'question',
        feedback:
          "Jake shrugs and says, \"I mean… yeah, I guess that makes sense.\" Mia grins, relieved someone asked instead of just deciding for her.",
      },
    ],
  },

  // ───────────────────────── Chapter 3 — Cafeteria ─────────────────────────
  cf_start: {
    id: 'cf_start',
    chapterId: 'cafeteria',
    characterId: 'jake',
    position: 'center',
    interaction: 1,
    dialogue:
      "Jake pulls out his lunch — in a hand-me-down pink lunchbox from his sister. A kid at the next table snickers, \"Ew, why's your lunchbox pink? That's a girl color!\" Jake looks down, embarrassed. What do you say, {name}?",
    choices: [
      {
        id: 'negate',
        text: "Yeah, that IS kind of a weird color for a boy to have.",
        nextScenarioId: 'cf_decision2',
        tier: 'negate',
        feedback: "Jake shrinks a little and mumbles that he'll ask his mom for a new one. He doesn't touch his lunch for a while.",
      },
      {
        id: 'affirm',
        text: "Colors don't have a gender — pink is just a color. Jake can like whatever he wants!",
        nextScenarioId: 'cf_decision2',
        tier: 'affirm',
        feedback:
          "Jake looks up, surprised, then grins. \"Yeah! It's actually my favorite color.\" He digs into his lunch, embarrassment gone.",
      },
      {
        id: 'question',
        text: 'Wait… since when do colors belong to a gender?',
        nextScenarioId: 'cf_decision2',
        tier: 'question',
        feedback:
          "The kid pauses, unsure how to answer. Jake straightens up a little: \"Yeah… since when?\" He starts eating again, a little more confident.",
      },
    ],
  },

  cf_decision2: {
    id: 'cf_decision2',
    chapterId: 'cafeteria',
    characterId: 'mia',
    position: 'left',
    interaction: 2,
    dialogue:
      "Mia unzips her backpack — it's covered in her favorite superhero. The same kid glances over: \"Whoa, a superhero backpack? Isn't that more of a boy thing?\" Mia pauses mid-zip. What do you say, {name}?",
    choices: [
      {
        id: 'negate',
        text: 'Yeah, superheroes ARE kind of a boy thing.',
        nextScenarioId: '',
        tier: 'negate',
        feedback: "Mia quickly zips her bag back up and tucks it under the table, a little quieter for the rest of lunch.",
      },
      {
        id: 'affirm',
        text: "Superheroes are for everyone — Mia can like whatever she wants, too!",
        nextScenarioId: '',
        tier: 'affirm',
        feedback:
          "Mia beams and pulls her backpack back out. \"I've got the whole set of stickers, wanna see?\" she asks, excited again.",
      },
      {
        id: 'question',
        text: 'Wait… why would liking superheroes be just a "boy thing"?',
        nextScenarioId: '',
        tier: 'question',
        feedback:
          "The kid shrugs, not really sure. Mia relaxes: \"Yeah, exactly,\" she says, unzipping her bag again to show off her stickers.",
      },
    ],
  },
};
