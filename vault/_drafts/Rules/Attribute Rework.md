---
share: false
---
This is a draft for reworking ability scores to fit percentile rolls. Nothing here is in the live rules yet, and it isn't published to the site.

Decided so far: an average score is 30, percentile rolls use the whole score, the modifier is (score - 30) / 5, and characters gain one +5 advance at every level after 1st. Everything marked **(my number)** is a suggestion to check.

# Draft Rules

## Ability Scores

An average ability score is 30. Scores go up and down in steps of 5.

Ability modifier = (ability score - 30) / 5, rounded down

| Score    | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 | 70 | 80 | 95  |
| -------- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | --- |
| Modifier | -3 | -2 | -1 | +0 | +1 | +2 | +3 | +4 | +5 | +6 | +8 | +10 | +13 |

- A percentile roll uses the **score**.
- Everything else uses the **modifier**: damage, hit points, stamina, spell points, d20 skill checks, skill ranks, and MSB.

## Starting Scores

1. Every score starts at 30.
2. Choose four advances of +5. No score can be chosen more than twice.
3. Apply racial modifiers. A racial +2 is now +5, and a racial -2 is now -5.

The highest possible starting score is 45. A GM can change the number of advances for a different style of game **(my numbers)**: 2 for Gritty, 3 for Low, 4 for Standard, and 5 for High Fantasy. These take the place of 10, 15, 20, and 25 point buy.

If characters feel weak at 1st level, Standard can become 5 advances. This makes a character broader but doesn't raise the highest score.

## Advancement

At every level after 1st, a character gains one ability score advance, adding +5 to one score as an inherent bonus.

**Limit:** a character can't put more than one advance per 4 levels (rounded up) into the same score. For example, a 5th level character has gained 4 advances, and at most 2 of them can be in Strength. This does the job of the "(maximum)" in the current table. The number is mine, and is being tested in the prototype game.

| Level | Total Advances | Most in One Score | Highest Score | Modifier | Modifier Now |
| ----- | -------------- | ----------------- | ------------- | -------- | ------------ |
| 1st   | 0              | 0                 | 45            | +3       | +5           |
| 2nd   | 1              | 1                 | 50            | +4       | +5           |
| 5th   | 4              | 2                 | 55            | +5       | +6           |
| 10th  | 9              | 3                 | 60            | +6       | +7           |
| 20th  | 19             | 5                 | 70            | +8       | +10          |
| 30th  | 29             | 8                 | 85            | +11      | +12          |
| 40th  | 39             | 10                | 95            | +13      | +15          |

This is enough to keep two scores at the limit at 5th level, three at 10th, and almost four from 20th level. The current rules allow three.

The limit matters more than the number of advances, as it decides how high the main score gets:

| One Advance For Every | Highest at 20th | Highest at 40th | Scores Kept at the Limit at 20th |
| --------------------- | --------------- | --------------- | -------------------------------- |
| 3 levels              | 80              | 115             | 2.7                              |
| **4 levels**          | **70**          | **95**          | **3.8**                          |
| 5 levels              | 65              | 85              | 4.8                              |
| Now (converted)       | 60              | 75              | 3                                |

## Items

Items never raise ability scores. A character's power comes from their own advancement, so no item slot has a choice that beats all others. No current item raises them, so this only needs to be written down.

# What Changes in Each Formula

| Rule                       | Now                                                | Draft                              |
| -------------------------- | -------------------------------------------------- | ---------------------------------- |
| Dodge                      | 30 + three times the Agility modifier              | Agility score                      |
| Combat and save skills     | Ranks + three times the modifier + 5 if trained    | Ranks + score + 5 if trained       |
| Chance to hit, ranged      | 50 + Ranged                                        | 20 + Ranged                        |
| Parry                      | 30 + your Melee - the attacker's Melee             | No change                          |
| Saving throw               | 50 + save skill - save penalty                     | No change                          |
| Save penalty               | Three times the modifier + half of ranks or level  | Score + half of ranks or level     |
| Save penalty from a DC     | Twice the amount above 10                          | 30 + twice the amount above 10     |
| Unarmored defense feats    | Three times a second modifier added to Dodge       | The amount the second score is above 30 |

A spell that makes a ranged attack uses 20 + Spellcraft in the same way.

# Damage and Hit Points

I expected these to need new numbers, but with an advance every level they don't. Modifiers end up only 1 or 2 lower than now, so I would leave both alone and review them on their own as planned.

| Level | Two-Handed Strength Damage, Now | Draft | Hit Points, Now | Draft |
| ----- | ------------------------------- | ----- | --------------- | ----- |
| 1st   | +7                              | +4    | 18              | 17    |
| 10th  | +10                             | +9    | 110             | 110   |
| 20th  | +15                             | +12   | 270             | 250   |
| 40th  | +22                             | +19   | 730             | 690   |

The damage is for the highest possible Strength. The hit points are for a d10 Hit Die and a good but not highest Endurance (14 now, 35 in the draft), raised as far as the limit allows.

1st level loses the most damage, so early fights are the first thing to test.

# Other Numbers to Convert

All of these are my numbers.

| Rule                          | Now                                 | Draft                                              |
| ----------------------------- | ----------------------------------- | -------------------------------------------------- |
| Strength Rating               | 1 / 2 / 3 / 4 / 5 / 6 / 9           | 1 / 1 / 2 / 2 / 3 / 4 / 5                          |
| Required scores               | 13 or 14 / 15 to 17 / 18            | 35 / 40 / 45                                       |
| Temporary bonuses             | +2 or +4 / +6                       | +5 / +10                                           |
| Fatigued and Exhausted        | -2 / -3                             | -5 / -10                                           |
| Ability damage and drain      | 1d4                                 | 2d4 (twice the dice)                               |
| Natural recovery              | 1 point each long rest              | 2 points                                           |
| Death threshold               | Endurance score + Hit Dice          | Half of the Endurance score + Hit Dice             |
| Time based on Endurance score | Rounds or hours equal to the score  | Half of the score                                  |
| Languages and literacy        | Intelligence 12 / 14                | 35 / 40                                            |
| Animal intelligence           | 1 or 2                              | 15 or lower                                        |
| Creatures without a race      | +4 to two scores, -2 to one         | +5 to two scores, -5 to one                        |
| Natural attackers             | +2 to a score, maximum +10          | +3 to a score, maximum +15                         |

Carrying capacity is four times as much for every 15 Strength, which matches the current table:

| Strength   | 20 | 25 | 30  | 35  | 40  | 45  | 50  | 55   | 60   |
| ---------- | -- | -- | --- | --- | --- | --- | --- | ---- | ---- |
| Heavy load | 35 | 65 | 100 | 150 | 250 | 400 | 600 | 1000 | 1600 |

Creature arrays, before racial bonuses:

| Array       | Basic                  | Boss                   |
| ----------- | ---------------------- | ---------------------- |
| Balanced    | 40, 35, 35, 35, 30, 25 | 40, 35, 35, 35, 30, 30 |
| Average     | 35, 35, 35, 35, 30, 30 | 35, 35, 35, 35, 35, 30 |
| Specialized | 40, 40, 35, 30, 30, 25 | 40, 40, 35, 30, 30, 30 |

# What to Watch

1. **High level Dodge goes up.** This is before Dodge Reduction and the 75% maximum.

   | Level | 1st | 5th | 10th | 20th | 30th | 40th |
   | ----- | --- | --- | ---- | ---- | ---- | ---- |
   | Now   | 45% | 48% | 51%  | 60%  | 66%  | 75%  |
   | Draft | 45% | 55% | 60%  | 70%  | 85%  | 95%  |

   Sense Motive doesn't keep up, as it uses the modifier. Dodge Reduction will probably need to grow with level.
2. **Ranged attacks hit more often** by the same amounts, which also adds critical hits above 100%.
3. **Neglected saves get worse.** A caster's highest score against a target with an average score and no ranks:

   | Level | 1st | 5th | 10th | 20th |
   | ----- | --- | --- | ---- | ---- |
   | Now   | 34% | 27% | 19%  | 0%   |
   | Draft | 34% | 20% | 10%  | 0%   |

   A target that keeps up both its score and its ranks saves as often as it does now.
4. **Fewer skill ranks.** A 1st level character with a 45 gets 4 ranks in place of 6, and 9 in place of 11 at 20th level. If that feels thin, 2 + the modifier brings back one.
5. **Low scores cost less** than in point buy, as there is no longer a way to lower a score for more points.

# Pages This Would Touch

- The 31 notes that use three times a modifier.
- Every heritage, for its racial modifiers.
- The feats and weapons that require a score, and the strength rating of armor and shields.
- Ability Scores, Character Creation, Character Advancement, Skills, Saving Throws, Combat Statistics, Carry Capacity, Creating Creatures, Companion Rules, and Summon Monster.
- A few abilities that count points above a score and need their own look, such as Elven Accuracy, Elven Memory, and Born Leader.

# Needs Your Decision

1. **Is one advance for every 4 levels the right limit?** This matters most.
2. **Four or five starting advances?** I used four, as you suggested keeping five in reserve.
3. **Should a player be able to lower a score by 5 to gain another advance?** Point buy allowed this, and I left it out.
