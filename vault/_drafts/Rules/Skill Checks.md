---
title: Skill Checks (Reasoning)
---
**Status: live in the wiki since 2026-12-30.** This page is kept for the reasoning; the rules themselves are on the Skills page. Skill checks moving to a d100, with difficulty set in a way similar to Rogue Trader, was decided. The formula, tables, and conversions below are all my numbers.

Choices made while converting that are not covered further down:

- Demoralize: the save penalty is half the Intimidate rank bonus + 3x Psyche + other modifiers, so it stays near its old strength.
- Moving past an enemy at full speed is -20. The page contradicted itself (+5 in the text, +10 in the table).
- Diagram Caster checks are -2 for each point of BCB, instead of the -4 a strict conversion would give.
- Perform for income rolls one check at +0. A failure earns nothing.
- Identifying a creature uses Easy, Normal, Hard, or Extreme by its rarity, at its CR.
- Feint is -8 against creatures that aren't humanoid, and -16 against animals.
- Shaken and Frightened give -10 to skill checks. Energy drain and addiction also give a penalty to percentile checks.
- Level-based bonuses stop at +30.
- Bumbler: a roll of 96 or higher is the mishap, and a roll of 5 or lower adds 2 degrees of success.
- Professional: income is doubled at rank 1 and twenty times as high at rank 3, matching the old ratios.

# The Rules

## Making a Skill Check

Roll d100. The check succeeds if the roll is equal to or below your chance:

Chance = 50 + your skill bonus + the difficulty modifier

Skill bonus = rank bonus + three times the ability modifier + other modifiers

- The ability modifier now counts three times, as it does for saves and combat skills. **Every skill then has the same formula**, and the separate one for combat skills goes away.
- A chance of 100% or more always succeeds, and 0% or less always fails, as with saves.
- Every full 10 points between the roll and the chance is one degree of success or failure, as with other percentile checks. "Fails by 5 or more" becomes "fails by one degree or more".

## Checks Against a Creature

Chance = 50 + your skill bonus - their skill bonus + other modifiers

Only the creature that acts rolls. Someone sneaking rolls Stealth against the guard's Perception, and a guard that actively searches rolls Perception against Stealth. No difficulty is added, since the opponent is the difficulty.

## Difficulty by Challenge Rating

Use this for anything that belongs to an area or an encounter, such as traps, locks, hazards, clues, and whatever the GM makes up. Pick the CR, then a label.

| CR    | Easy | Normal | Hard | Extreme |
| ----- | ---- | ------ | ---- | ------- |
| 0-2   | +30  | +10    | -10  | -35     |
| 3-5   | +25  | +5     | -15  | -40     |
| 6-10  | +15  | -5     | -25  | -50     |
| 11-15 | +0   | -20    | -40  | -65     |
| 16-20 | -10  | -30    | -50  | -75     |
| 21-25 | -20  | -40    | -60  | -85     |
| 26-30 | -35  | -55    | -75  | -100    |
| 31-35 | -50  | -70    | -90  | -115    |
| 36-40 | -55  | -75    | -95  | -120    |

It is built so that an expert facing something of their own level succeeds this often:

| Character                                 | Easy | Normal | Hard | Extreme |
| ----------------------------------------- | ---- | ------ | ---- | ------- |
| Expert, at any level                      | 95%  | 75%    | 55%  | 30%     |
| No ranks and a +1 modifier, at 1st level  | 83%  | 63%    | 43%  | 18%     |
| No ranks and a +1 modifier, at 18th level | 43%  | 23%    | 3%   | 0%      |

An expert has every rank and a main ability modifier of +3 that grows with level. These are the targets; within a CR row the real chance is up to 10% lower or higher, since each row covers several levels. Skill feats and items come on top of that.

## Fixed Tasks

Climbing a rope doesn't get harder because the climber is 20th level. Tasks like that keep one listed difficulty modifier, so characters outgrow them. Rogue Trader does the same for many of its tests.

| Old DC | Difficulty | Example                                | Average Person | Expert at 1st | Expert at 8th | Expert at 18th |
| ------ | ---------- | -------------------------------------- | -------------- | ------------- | ------------- | -------------- |
| 5      | +10        | Climb a rope against a wall            | 60%            | 74%           | 90%           | 100%           |
| 10     | +0         | Swim in calm water                     | 50%            | 64%           | 80%           | 100%           |
| 15     | -10        | Climb a tree, provide first aid        | 40%            | 54%           | 70%           | 96%            |
| 20     | -20        | Find a secret door, open a simple lock | 30%            | 44%           | 60%           | 86%            |
| 25     | -30        | Climb a brick wall                     | 20%            | 34%           | 50%           | 76%            |
| 30     | -40        | Climb an overhang                      | 10%            | 24%           | 40%           | 66%            |
| 40     | -60        | Open a master lock                     | 0%             | 4%            | 20%           | 46%            |

An average person has no ranks and a +0 modifier.

## Taking Your Time

- **Routine** (was taking 10): when not in danger or distracted, treat the roll as 50. An average person then always manages a +0 task.
- **Thorough** (was taking 20): when failure has no penalty and there is time, take 20 times as long and treat the roll as 25.

# Converting the Wiki

About 500 mentions of a DC in 141 notes, plus about 250 bonuses and penalties to skills.

| Now                                               | New                                                         |
| ------------------------------------------------- | ----------------------------------------------------------- |
| A DC                                              | 2 lower for each point above 10, as saves already do        |
| A change to a DC, or a modifier in a skill's table | Doubled, so DC +5 is -10                                   |
| DC 10 + a spell's BCB                             | -2 for each point of BCB                                    |
| DC 15 + a spell's BCB                             | -10, and -2 for each point of BCB                           |
| DC 10 + the CR of a trap                          | Normal difficulty for that CR                               |
| A bonus or penalty from a feat, item, spell, race, or size | 5 for each point, up to 30. A skill feat's +2 is +10 |
| Fails by 5 or more                                | Fails by one degree or more                                 |
| Roll 1d20 twice and take the better               | Roll twice and take the better                              |

Some skills need more than that:

| Rule                                    | Now                                        | New                                                                 |
| --------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------- |
| Long jump                               | DC equal to the feet jumped                | +20, and -2 for each foot                                            |
| High jump                               | DC 4 for each foot                         | +20, and -8 for each foot                                            |
| Moving past an enemy (Acrobatics)       | Against its MSB check                      | 50 + your Acrobatics - its Melee skill bonus                         |
| Escaping a grapple (Escape Artist)      | Against its MSB check                      | 50 + your Escape Artist - its Melee skill bonus                      |
| Resisting a trip with Acrobatics        | Acrobatics in place of MSB                 | Stays on the d20 until maneuvers move                                |
| Diplomacy                               | 10 to 25 + the target's Psyche modifier    | +0, -10, -20, or -30, and -3 for each point of its Psyche modifier   |
| Forcing cooperation with Intimidate     | 10 + its Hit Dice + its Focus modifier     | -2 for each of its Hit Dice, and -3 for each point of its Focus modifier |
| Concentration when damaged              | 10 + the damage + half the BCB             | -2 for each point of damage, and -1 for each point of BCB            |
| Disguise                                | The result is kept and compared later      | The observer rolls Perception against your Disguise skill bonus      |
| Stealth against several creatures       | One result compared with each              | One roll, compared with your chance against each creature            |
| Income from Perform                     | Higher DCs pay more                        | One check at +0, moving up one row for each 2 degrees of success     |
| Income from Professional                | Gold equal to the result                   | Twice the gold of a normal laborer (10 + 2 for each degree of success) |

# What Stays on a d20 for Now

- Maneuvers have since moved to the d100 too, see Maneuver Checks. Where the two pages differ, that one is newer.
- **Initiative**. Dispelling and other SPB checks have since moved too, see SPB Checks.

# What to Watch

- **High level characters can fail easy things again.** An expert at 18th level now can't fail a DC 30 task. Here they succeed 66% of the time, or always when they can be thorough.
- **Ability scores matter more.** At 20th level a +10 modifier is worth 30, close to the 35 from ranks. A character with no ranks but a high ability score is still decent.
- **Concentration when damaged is still harsh.** 30 damage is -60. Using -1 for each point would give casters a real chance.
- **Skill feats are stronger**, at +10. You wanted them to matter more.
