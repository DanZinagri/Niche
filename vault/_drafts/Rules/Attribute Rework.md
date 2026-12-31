---
share: false
---
This is a draft for reworking ability scores to fit percentile rolls, along with the skills, maneuvers, hit points, and damage that depend on them. Nothing here is in the live rules yet, and it isn't published to the site.

Decided so far:

- An average score is 30, and percentile rolls use the whole score.
- Characters gain one +5 advance at every level after 1st, and can lower up to two starting scores.
- Skill checks and maneuvers become percentile checks. Maneuvers use Melee.
- Skill ranks come from the class, and a skill gains at most 1 rank each level.
- There is one ability modifier, a tenth of the score, and everything that isn't a percentile roll uses it.
- Hit Dice no longer set hit points. Every class starts from 10 and gains twice its Endurance modifier each level.
- A weapon's damage dice grow with its enhancement bonus, on a gentler chart than the one for size.

Everything marked **(my number)** is a suggestion to check.

# Draft Rules

## Ability Scores

An average ability score is 30. Scores go up and down in steps of 5.

Ability modifier = ability score / 10, rounded down

This is simply the first digit of a two-digit score.

| Score    | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 | 70 | 80 | 95 |
| -------- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- |
| Modifier | 1  | 2  | 2  | 3  | 3  | 4  | 4  | 5  | 5  | 6  | 7  | 8  | 9  |

- The **whole score** is used for Dodge and for every skill, including combat and save skills.
- The **modifier** is used for everything else, such as hit points, damage, stamina, and spell points.

Every second advance raises the modifier. The one in between still adds 5% to everything that uses the whole score.

## Starting Scores

1. Every score starts at 30.
2. Choose four advances of +5. No score can be chosen more than twice.
3. You may lower scores by 5, up to two times, in one score or in two different ones. Each time, choose one more advance. A lowered score can't also be advanced **(my rule)**.
4. Apply racial modifiers. A racial +2 is now +5, and a racial -2 is now -5.

The highest possible starting score is still 45, as lowering scores doesn't allow a third advance in one score **(my rule)**. The lowest is 15. For example, a character could lower Intelligence and Psyche to 25, and have six advances to spend on Strength, Endurance, and Focus.

A GM can change the number of advances for a different style of game **(my numbers)**: 2 for Gritty, 3 for Low, 4 for Standard, and 5 for High Fantasy. These take the place of 10, 15, 20, and 25 point buy.

If characters feel weak at 1st level, Standard can become 5 advances. This makes a character broader but doesn't raise the highest score.

## Advancement

At every level after 1st, a character gains one ability score advance, adding +5 to one score as an inherent bonus.

**Limit:** a character can't put more than one advance per 4 levels (rounded up) into the same score. For example, a 5th level character has gained 4 advances, and at most 2 of them can be in Strength. This does the job of the "(maximum)" in the current table. The number is mine, and is being tested in the prototype game.

| Level | Total Advances | Most in One Score | Highest Score | Modifier | Modifier Now |
| ----- | -------------- | ----------------- | ------------- | -------- | ------------ |
| 1st   | 0              | 0                 | 45            | 4        | 5            |
| 2nd   | 1              | 1                 | 50            | 5        | 5            |
| 5th   | 4              | 2                 | 55            | 5        | 6            |
| 10th  | 9              | 3                 | 60            | 6        | 7            |
| 20th  | 19             | 5                 | 70            | 7        | 10           |
| 30th  | 29             | 8                 | 85            | 8        | 12           |
| 40th  | 39             | 10                | 95            | 9        | 15           |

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

# Skills

## Skill Bonus

Every skill, including combat and save skills, uses the same formula:

Skill bonus = ability score + 2 for each rank + other modifiers

## Skill Ranks

**Replaced:** the live rules now make a rank worth +5 (see [[Skill Ranks]]), with 1 physical and 2 mental ranks each level plus extra from classes. The +2 ranks and tables below are what the prototype uses.

A skill can't have more ranks than your total Hit Dice, so it gains at most 1 each level. A rank is now worth +2 **(my number)**. A skill with every rank ends up exactly as high as it does with 2 ranks of +1 each level.

Ranks each level come from the class and no longer from ability scores **(my numbers)**:

| Class                                                  | Physical | Mental |
| ------------------------------------------------------ | -------- | ------ |
| Rogue                                                  | 4        | 3      |
| Ranger                                                 | 3        | 3      |
| Barbarian, Fighter, Blade Binder, and advanced martial | 3        | 2      |
| Battlemage, Grim Knight, Magus, and Eldritch Knight    | 2        | 2      |
| Druid                                                  | 2        | 3      |
| Sorcerer                                               | 1        | 3      |
| Wizard                                                 | 1        | 4      |

A rank here keeps one skill at its maximum. The live rules give a 20th level character with a +10 modifier 11 ranks, enough for about five skills of that type, so this is harsher. Willpower and Resilience are bought with the same ranks.

Combat skill ranks **(my numbers)**:

| Class Type | Free Ranks Each Level                         |
| ---------- | --------------------------------------------- |
| Martial    | 1 in Melee and 1 in Ranged                    |
| Hybrid     | 1 in Melee, Ranged, or Spellcraft             |
| Casting    | 1 in Spellcraft                               |
| Creature   | 1 in Melee and 1 in Ranged for every 2 levels |

With a maximum of 1 rank each level, a martial class is always at its best in Melee and Ranged, and spends its other ranks elsewhere. The live rules make it pay for half.

## Skill Checks

A skill check is a percentile check. A skill with an opponent compares the two bonuses, and one without uses the DC:

| Check           | Chance                                                          |
| --------------- | --------------------------------------------------------------- |
| Against someone | 50 + your skill bonus - their skill bonus                       |
| Against a DC    | 20 + your skill bonus, and 2 less for each point of DC above 10 |

These are the conversions the prototype game already uses. As a set of difficulties:

| Difficulty | Old DC | Chance       | Average, No Ranks     | 45, 1 Rank at 1st  | 60, Every Rank at 10th |
| ---------- | ------ | ------------ | --------------------- | ------------------ | ---------------------- |
| Easy       | 10     | 20 + skill   | 50%                   | 67%                | 100%                   |
| Moderate   | 15     | 10 + skill   | 40%                   | 57%                | 90%                    |
| Hard       | 20     | Skill        | 30%                   | 47%                | 80%                    |
| Very Hard  | 30     | Skill - 20   | 10%                   | 27%                | 60%                    |
| Heroic     | 40     | Skill - 40   | 0%                    | 7%                 | 40%                    |

- **Taking 10** becomes treating the roll as 50, and **taking 20** becomes treating it as 25 **(my numbers)**. An average character with no ranks still passes DC 10 by taking 10, and DC 20 by taking 20.
- **Feint** is 50 + your Bluff - the target's Sense Motive, with -20 against animals (it was -8). It grants an extra attack for every full 10 rolled below the chance, in place of every 5 on the old check. The prototype already plays this way.
- **Moving past an enemy** with Acrobatics is 40 + your Acrobatics - the enemy's Melee bonus **(my number)**. This takes the place of the roll against MSB + 5.
- **Skill feats** can then be made stronger, as you suggested. A +2 would be +10 at the usual rate. The prototype uses +5 for now, so +10 is worth trying.

## Maneuvers

Chance = 50 + your Melee bonus - the target's Melee bonus

- The target uses its Melee ranks with Strength against Grapple and Reposition, with Agility against Dirty Trick and Trip, and with either against Disarm and Sunder. This is the same split as now.
- This one roll replaces both d20s. The target doesn't also Dodge, Parry, or Block.
- Acrobatics against a Trip and Escape Artist against a Grapple replace the target's Melee bonus, as they do now.
- MSB goes away as a separate formula. A sheet keeps two small lines, **maneuver bonus** and **maneuver resistance**, for bonuses that only apply to maneuvers. A +1 to either becomes +5 **(my number)**, so Stunned is -20 and maintaining a grapple is +25.
- The enhancement bonus of a weapon still doesn't apply.
- Natural 1s and 20s go away, like on other percentile checks.

# What Changes in Each Formula

| Rule                      | Now                                                | Draft                                           |
| ------------------------- | -------------------------------------------------- | ----------------------------------------------- |
| Dodge                     | 30 + three times the Agility modifier              | Agility score                                   |
| Combat and save skills    | Ranks + three times the modifier                   | Score + 2 for each rank                         |
| Chance to hit, ranged     | 50 + Ranged                                        | 20 + Ranged                                     |
| Parry                     | 30 + your Melee - the attacker's Melee             | No change                                       |
| Saving throw              | 50 + save skill - save penalty                     | No change                                       |
| Save penalty from ranks   | Three times the modifier + half of the ranks       | Score + ranks                                   |
| Save penalty from a level | Three times the modifier + half of the level       | Score + half of the level                       |
| Save penalty from a DC    | Twice the amount above 10                          | 30 + twice the amount above 10                  |
| Sense Motive              | Half of the bonus lowers Dodge                     | A fifth of the bonus lowers Dodge **(my number)** |
| Hit points                | 10 + (Hit Die average + modifier) for each level   | 10 + twice the Endurance modifier for each level |
| Abilities based on ranks  | A half or a quarter of the ranks                   | All of the ranks, or half of them               |
| Unarmored defense feats   | Three times a second modifier added to Dodge       | The amount the second score is above 30         |

A spell that makes a ranged attack uses 20 + Spellcraft in the same way.

Prerequisites that ask for a number of ranks are halved.

# Hit Points

Hit points = 10 + twice your Endurance modifier for each level

Nobody rolls or looks up a Hit Die. This stays close to now, as the average of a d10 is 6 and an average Endurance of 30 also gives 6. For a good Endurance (14 now, 35 in the draft) raised as far as the limit allows:

| Level | Now, d8 | Now, d10 | Now, d12 | Draft, All Classes |
| ----- | ------- | -------- | -------- | ------------------ |
| 1st   | 17      | 18       | 19       | 16                 |
| 5th   | 50      | 55       | 60       | 50                 |
| 10th  | 100     | 110      | 120      | 110                |
| 20th  | 250     | 270      | 290      | 250                |
| 40th  | 690     | 730      | 770      | 650                |

Each point of the modifier is worth 2 hit points for every level, so hit points rise in larger steps: 20 at 10th level and 40 at 20th. Hit Dice stay as a count of levels. Sorcerer bloodlines that raise the Hit Die need a new benefit in its place.

# Damage

## Larger Dice for Enhanced Weapons

For each +1 of a weapon's enhancement bonus, its damage dice improve by one step. The bonus is still added to damage as well.

The current size chart is too steep for this, as a +5 greatsword would deal 12d6. This uses a gentler one **(my numbers)**:

1d4, 1d6, 1d8, 1d10, 2d6, 2d8, 2d10, 2d12, 3d10, 3d12

| Weapon     | +0  | +1   | +2   | +3   | +4   | +5   | +5 on the Current Chart |
| ---------- | --- | ---- | ---- | ---- | ---- | ---- | ----------------------- |
| Dagger     | 1d4 | 1d6  | 1d8  | 1d10 | 2d6  | 2d8  | 3d6                     |
| Longsword  | 1d8 | 1d10 | 2d6  | 2d8  | 2d10 | 2d12 | 6d6                     |
| Greatsword | 2d6 | 2d8  | 2d10 | 2d12 | 3d10 | 3d12 | 12d6                    |

A 1d12 counts as 2d6. Critical hits and Vital Strike multiply these larger dice, so both become stronger.

## Compared With Now

A greatsword with the highest possible Strength, two-handed, and an enhancement of +0, +1, +3, +5, and +5. "Hits" is how many it takes to drop the character from the hit point table (d10 for now), before armor. "Dice" is how much of the damage comes from the dice.

| Level | Now                         | Draft                        |
| ----- | --------------------------- | ---------------------------- |
| 1st   | 2d6+7: 1.3 hits, dice 50%   | 2d6+6: 1.2 hits, dice 54%    |
| 5th   | 2d6+10: 3.2 hits, dice 41%  | 2d8+8: 2.9 hits, dice 53%    |
| 10th  | 2d6+13: 5.5 hits, dice 35%  | 2d12+12: 4.4 hits, dice 52%  |
| 20th  | 2d6+20: 10 hits, dice 26%   | 3d12+15: 7.2 hits, dice 57%  |
| 40th  | 2d6+27: 21.5 hits, dice 21% | 3d12+18: 17.3 hits, dice 52% |

The dice stay at about half of the damage at every level, and fights at 20th level get about a quarter shorter. 40th level is still slow, as the dice stop growing at +5.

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

   Sense Motive now grows too. With every rank and an average Focus raised a little, it lowers Dodge by about 6 at 1st level, 11 at 10th, 16 at 20th, and 26 at 40th. With no ranks it lowers Dodge by 6, so everyone's Dodge is a little lower than the table.
2. **Ranged attacks hit more often** by the same amounts, which also adds critical hits above 100%.
3. **Neglected saves get worse.** A caster's highest score against a target with an average score and no ranks:

   | Level | 1st | 5th | 10th | 20th |
   | ----- | --- | --- | ---- | ---- |
   | Now   | 34% | 27% | 19%  | 0%   |
   | Draft | 34% | 20% | 10%  | 0%   |

   A target that keeps up both its score and its ranks saves as often as it does now.
4. **Skills are flatter.** A rank was worth 5% on a d20 and is now worth 2%. In the prototype this ended the Feint that never fails, and cost the rogue and two-weapon builds the most.
5. **Lowered scores.** Without negative modifiers, a low score hurts through skills, saves, Dodge, and hit points. Intelligence has none of the last three, so it may become the usual one to lower.
6. **Modifiers are flatter.** An average character has 3 and not 0, while the best is 7 at 20th level and not 10. Abilities that count the modifier get better for everyone early and weaker for specialists late.

# Pages This Would Touch

- The 31 notes that use three times a modifier.
- The 88 notes that use MSB, about 90 that scale with ranks, about 150 with a rank prerequisite, and about 140 that use a DC.
- Every class, for skill ranks and hit points.
- Every heritage, for its racial modifiers.
- The feats and weapons that require a score, and the strength rating of armor and shields.
- Ability Scores, Character Creation, Character Advancement, Skills, Saving Throws, Combat Statistics, Carry Capacity, Creating Creatures, Companion Rules, and Summon Monster.
- A few abilities that count points above a score and need their own look, such as Elven Accuracy, Elven Memory, and Born Leader.

# Needs Your Decision

1. **Is a rank worth +2?** This keeps a fully ranked skill the same as now. +3 would make ranks matter more next to ability scores, but spread characters further apart.
2. **Is the table of ranks by class right?**
3. **Is one advance for every 4 levels the right limit?**
4. **Four or five starting advances?** Lowering scores now lets a player reach five or six, so I would keep four.
5. **Should the gentler dice chart also replace the one for creature size?** One chart is easier to remember, but large creatures would deal less damage.
