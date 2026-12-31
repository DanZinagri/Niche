---
share: true
title: Skills
---
This page details the various skills of Xolyn RPG.

```dataview
Table without ID "[[/" + file.folder +"/" + file.name + "]]" AS "Name", Attr AS "Ability", SkillTyp AS "Type"
FROM #Skills 
SORT SkillTyp ASC, file.name ASC
```
## Skills and Skill Ranks:

Skills represent various basic abilities a character possesses. As you gain hit dice, including your first, you gain skill ranks to invest in your skills. Ranks represent one’s training and experience in a skill, and each rank adds +5 to it. This part of a skill is called its **rank bonus**; a skill with 3 ranks has a rank bonus of 15.

Skill bonus = rank bonus + three times the ability modifier + other modifiers

Skill ranks are broken up into two types, physical and mental. At each level, you gain 1 physical skill rank and 2 mental skill ranks, plus 1 extra physical skill rank at 1st level. Many classes grant additional ranks, as described on each class’s page. Physical skill ranks can only be spent on physical skills, and mental skill ranks on mental skills.

A skill can have 1 rank, plus 1 for every 3 Hit Dice you possess:

| Hit Dice      | 1  | 3  | 6  | 9  | 12 | 15 | 18 | 21 | 24 | 27 | 30 | 33 | 36 | 39 |
| ------------- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- | -- |
| Maximum Ranks | 1  | 2  | 3  | 4  | 5  | 6  | 7  | 8  | 9  | 10 | 11 | 12 | 13 | 14 |
| Rank Bonus    | 5  | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 | 65 | 70 |

### Combat Skills

[[Melee]], [[Ranged]], and [[Spellcraft]] are combat skills. They gain ranks and determine their skill bonus as other skills do, but are used for attacks and defenses rather than to make skill checks.

| Skill      | Ability                  | Used For                                                                  |
| ---------- | ------------------------ | ------------------------------------------------------------------------- |
| Melee      | Strength                 | Parrying, and overcoming the Parry of others                              |
| Ranged     | Agility                  | Hitting with ranged attacks                                               |
| Spellcraft | Casting ability modifier | Hitting with spells that make a ranged attack                               |

An ability that allows a creature to use a different ability modifier on attacks with a weapon, such as the Weapon Finesse feat, applies to the combat skill when using that weapon.

#### Combat Skill Ranks

Many classes grant ranks in combat skills, as described on each class’s page. These are in addition to a creature’s normal skill ranks. A creature may also invest physical skill ranks into Melee and Ranged, and mental skill ranks into Spellcraft.

The maximum ranks in a combat skill work like those of other skills, 1 rank plus 1 for every 3, but count class levels rather than Hit Dice:

- Melee and Ranged: Levels in martial, hybrid, and creature classes + half of its levels in casting classes (rounded down). A companion counts all of its Hit Dice.
- Spellcraft: Levels in casting and hybrid classes + half of its levels in martial and creature classes (rounded down).

A feat that changes the ability modifier of skills of your choice, such as Knowledge of Ages, cannot be used to select a combat skill.

### Skill Checks

When a character uses a skill they must roll to determine their success or degree of success. A skill check is a percentile check: roll a d100, and if the result is equal to or lower than your chance, the check succeeds. A character does not need to have ranks in a skill to use it.

Chance = 50 + skill bonus + difficulty modifier + other modifiers

The difficulty modifier represents how hard the task is, with a higher number being easier. Where a skill lists the difficulty of a task, it is this modifier.

A chance of 100% or more always succeeds, and a chance of 0% or less always fails. Every full 10 points between the roll and your chance is one degree of success, or one degree of failure if the check failed. See [[Degrees of Success and Failure]].

If you would automatically pass a skill check and the degree by which you succeed would not matter, you may choose to simply not roll the skill check (GM Discretion) to expedite gameplay.

#### Checks Against a Creature

When a skill check is opposed by another creature, the skill of that creature takes the place of the difficulty modifier:

Chance = 50 + your skill bonus - their skill bonus + other modifiers

Only the creature attempting the check rolls. Bonuses and penalties to a creature's skill checks also apply when its skill is used against the check of another creature. For example, a creature sneaking past a guard rolls Stealth against the guard's Perception, while a guard searching for a hidden creature rolls Perception against that creature's Stealth.

#### Difficulty by Challenge Rating

Challenges that belong to an area or encounter, such as traps, locks, hazards, and clues, become harder with its Challenge Rating (CR). Choose the row for the CR, and then how difficult the task is for that CR:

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

A creature with the maximum ranks in a skill and a high ability modifier for it succeeds around 95% of the time at an Easy task of its own level, 75% at Normal, 55% at Hard, and 30% at Extreme.

#### Fixed Difficulty

Tasks that are the same wherever they are found, such as climbing a rope or swimming in calm water, instead have a fixed difficulty that does not change with CR:

| Difficulty | Task                                        |
| ---------- | ------------------------------------------- |
| +10        | Climb a rope with a wall to brace against   |
| +0         | Swim in calm water                          |
| -10        | Climb a tree, or provide first aid          |
| -20        | Find a secret door, or pick a simple lock   |
| -30        | Climb a brick wall                          |
| -40        | Climb an overhang                           |
| -60        | Pick a master lock                          |

#### Checks Against a DC

Some effects list a DC for their saving throw, such as a poison or disease. A skill check made against a DC has a difficulty modifier of -2 for each point the DC exceeds 10 (or +2 for each point it is below 10).

#### Routine Checks

When not in immediate danger or distracted, such as being in combat, you may choose to make a routine check. Instead of rolling, treat the result of the d100 as 50. The check succeeds if your chance is 50% or higher, which makes many everyday tasks automatically successful.

#### Thorough Checks

When you have time, are not in danger or distracted, and the skill being attempted has no penalty to failure, you can make a thorough check. Instead of rolling, treat the result of the d100 as 25. This represents a character trying over and over until they do about as well as they can, and as such takes 20 times as long as it normally would (2 minutes if the skill would take 1 round normally).

Thorough checks are usually used for Disable Device, Escape Artist, or Perception.