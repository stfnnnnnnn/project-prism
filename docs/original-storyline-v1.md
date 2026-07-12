# AGAPAY — Original Storyline (v1, pre-Clark/Mary revision)

> Archived snapshot of the game's content and scoring system as it existed
> before the 2026-07-12 revision that replaced Chapter 1 with the Clark/Mary/
> Miss Lea storyboard and switched the whole game to the NEGATE/QUESTION/
> AFFIRM scoring model. Preserved for reference — this file is documentation
> only and is not read by the app.

## Characters

| ID | Name | Role | Art asset |
|---|---|---|---|
| `mia` | Mia | Friend | `/images/char-friend.svg` |
| `jake` | Jake | Classmate | `/images/char-bully.svg` |
| `coach` | Coach Lee | PE Teacher | `/images/char-teacher.svg` |

## Chapters

1. **Playground — "The Tug-of-War"** (`bg-playground.svg`)
2. **Classroom — "The Group Project"** (`bg-classroom.svg`)
3. **Cafeteria — "Boys Don't Cry"** (`bg-cafeteria.svg`)

Each chapter had two decision points. Every decision offered exactly two
choices, tagged with a **tier** (`best` / `good` / `poor`) rather than three
symmetric options. A `poor` choice routed through a one-line "bridge" node
(a gentle reflection from another character) before rejoining the same
second decision that a `best` choice reached directly.

---

## Chapter 1 — Playground: "The Tug-of-War"

**`pg_start`** — Mia (left), trait: `courage`

> "We just won tug-of-war, {name}! But then Jake walked up to me and said,
> 'Whoa, you're really strong… for a girl!' That felt kind of weird. What do
> you think I should say back?"

- **[best → `pg_decision2`]** "Strong is strong — it's not just a boy thing!"
  - Feedback: "You named the assumption directly and kept it friendly. That's
    exactly how we can speak up about stereotypes without starting a fight."
- **[poor → `pg_bridge`]** "Thanks — he's just being nice."
  - Feedback: "It's true he probably meant it as a compliment! But 'strong
    for a girl' hints that girls aren't usually strong — that's the sneaky
    part about microaggressions. They can sound nice on the surface."

**`pg_bridge`** — Coach Lee (center)

> "That's okay, {name} — compliments can be tricky to untangle! Comments
> like 'strong for a girl' suggest that being a girl usually means being
> weaker. Let's go tell Jake what you noticed."

- **[best → `pg_decision2`]** "Okay, let's go talk to him." (no feedback,
  pure narrative bridge)

**`pg_decision2`** — Jake (left), trait: `empathy`

> "Oh… I didn't really think about it that way. I guess I just hear people
> say stuff like that a lot. Sorry, {name}! Mia, you're just really strong,
> period."

- **[best → `pg_end`]** "That's okay — thanks for hearing us out! Want to
  know why it matters?"
  - Feedback: "You didn't just correct a stereotype — you helped Jake
    understand WHY it matters, which makes it less likely he'll repeat it.
    That's real allyship."
- **[good → `pg_end`]** "It's fine, let's just go play."
  - Feedback: "You still spoke up, and that matters a lot! Explaining a
    little more next time is a great next step."

**`pg_end`** — Mia (center), chapter end

> "Thanks for having my back, {name}! Come on, let's line up for the next
> round together."

---

## Chapter 2 — Classroom: "The Group Project"

**`cr_start`** — Coach Lee (center), trait: `fairness`

> "Alright team, time for your group project! Jake just said, 'Mia should
> do the poster since girls are neater, and I'll build the model since boys
> are better at building.' What do you say, {name}?"

- **[best → `cr_decision2`]** "Let's pick jobs based on what we like doing,
  not boy or girl stuff."
  - Feedback: "Great call! Splitting jobs by 'boy things' and 'girl things'
    leaves people out of things they might actually be great at. Picking by
    interest is fair to everyone."
- **[poor → `cr_bridge`]** "Okay sure, sounds fine."
  - Feedback: "Going along with it keeps things easy for now, but it quietly
    tells everyone that jobs really do belong to 'boys' or 'girls.' That's
    not true — anyone can build or design!"

**`cr_bridge`** — Mia (left)

> "Um, actually… I really wanted to try building the model. I just didn't
> want to make it weird by saying so."

- **[best → `cr_decision2`]** "Let's ask her what she'd actually like to
  do." (no feedback, narrative bridge)

**`cr_decision2`** — Mia (left), trait: `teamwork`

> "I'd love to help build the model, and maybe Jake could help design part
> of the poster too?"

- **[best → `cr_end`]** "Let's mix it up — everyone tries a bit of
  everything!"
  - Feedback: "That's teamwork! When everyone gets to try different jobs,
    the whole group learns more and nobody feels boxed in."
- **[good → `cr_end`]** "Sure Mia, you can just switch with Jake."
  - Feedback: "That fixes it for Mia, which is kind! Mixing everyone's jobs
    together would help even more next time."

**`cr_end`** — Jake (center), chapter end

> "Actually, designing sounds fun. Thanks, {name} — this project's going to
> look awesome."

---

## Chapter 3 — Cafeteria: "Boys Don't Cry"

**`cf_start`** — Jake (center), trait: `empathy`

> "Ow— (Jake trips carrying his tray and scrapes his knee, eyes watering)
> Someone at the next table laughs and says, 'Come on, boys don't cry!'
> What do you say, {name}?"

- **[best → `cf_decision2`]** "It's okay to cry, Jake — everyone feels pain.
  Are you okay?"
  - Feedback: "Exactly. Crying is just a normal way bodies deal with pain or
    big feelings — it has nothing to do with being a boy or a girl. Checking
    in on a friend matters most."
- **[poor → `cf_bridge`]** "Yeah, tough it out — boys don't cry."
  - Feedback: "That's a common thing to hear, but it teaches boys to hide
    how they feel instead of asking for help when they're hurt. Everyone
    gets to feel their feelings."

**`cf_bridge`** — Coach Lee (center)

> "Hey — crying when you're hurt is just being human, {name}. Let's go make
> sure Jake's okay."

- **[best → `cf_decision2`]** "Okay, let's go check on him." (no feedback,
  narrative bridge)

**`cf_decision2`** — Jake (left), trait: `courage`

> "Thanks… I'm okay, I guess. It's kind of embarrassing crying in front of
> everyone though."

- **[best → `cf_end`]** "Crying doesn't make you less strong. I've cried
  too!"
  - Feedback: "Sharing that you've felt the same way takes courage, and it
    helps Jake feel a lot less alone. Big feelings are for everybody."
- **[good → `cf_end`]** "It's okay, no one's laughing at you."
  - Feedback: "That's reassuring! Naming that crying is normal for everyone
    makes the message even stronger."

**`cf_end`** — Mia (center), chapter end

> "You two are the best. Let's go finish lunch — extra dessert today, my
> treat!"

---

## Scoring system (v1)

- `TIER_POINTS`: `best = 3`, `good = 2`, `poor = 1`
- Each of the 6 decision nodes (2 per chapter × 3 chapters) is tagged with a
  single `trait` it measures: `courage`, `empathy` (×2, one per chapter 1
  and 3), `fairness`, `teamwork`.
- `MAX_POINTS = 6 decisions × 3 = 18`
- **Star rating**: `round((totalPoints / MAX_POINTS) * 5)`, clamped to 1–5,
  computed once at the very end across all three chapters combined.
- **Badges**: five trait badges (`empathy`/`courage`/`fairness`/`kindness`/
  `teamwork`), each with a label, description, and gradient color. At the
  end of the full playthrough, trait points are summed across all six
  decisions; whichever trait(s) scored highest (ties allowed, max 2 shown)
  became the awarded badge(s):
  - **Empathy Champion** — "You notice how others feel and respond with
    care."
  - **Voice of Courage** — "You speak up for what is fair, even when it
    feels hard."
  - **Fairness Advocate** — "You believe everyone deserves an equal chance,
    no matter what."
  - **Kind Heart** — "You choose kindness in everyday moments." (never
    actually reachable in v1 — no decision node was tagged `kindness`)
  - **Team Player** — "You bring people together instead of dividing them."

There was a single combined summary screen (`EndScreen`) shown once after
all three chapters, with the star rating and 1–2 badge(s). There was no
per-chapter debrief — chapters flowed straight into a `ChapterTransition`
interstitial with no scoring feedback shown until the very end.
