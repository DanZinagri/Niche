---
share: false
---
This is a draft for replacing the Willpower and Resilience skills with saves made directly from ability scores, and for moving Dodge Reduction from Sense Motive to Focus. **This went live on 2026-12-30** with the current ability scores. The section for the attribute rework is still a draft. The old skill pages are in `_drafts/Skills/Removed Save Skills`.

Decided so far:

- Saves come from ability scores and not from skills, so that spreading out ability scores is rewarded and no skill is a must-have.
- Dodge Reduction comes from Focus and not from Sense Motive.
- Level is left out of saves for now. Ability score increases on the way to 40th level make it matter on their own.

Everything marked **(mine)** is a suggestion to check.

# Draft Rules

## Saving Throws

There are five saves, one for each ability score except Agility. Avoiding something by moving out of the way is still a Dodge.

Chance to succeed = 50 + three times your ability modifier - the save penalty of the effect

- Skill ranks and level are never added to a save.
- The 75% maximum is removed. A chance of 100% or more always succeeds, and one of 0% or less always fails. **(mine)**
- They keep the name "save", such as "an Endurance save". Most existing text then only needs the name of the save changed. **(mine)**
- Bonuses and penalties to saves, degrees of success, and willing failure work as they do now.
- Saves against maneuvers aren't part of this, as those are resisted with MSB.

## What Each Save Resists

| Save         | Resists **(mine)**                                                   |
| ------------ | -------------------------------------------------------------------- |
| Strength     | Being held, lifted, crushed, slowed, or knocked down                 |
| Endurance    | Poison, disease, drugs, decay, fatigue, bodily change, and exertion  |
| Intelligence | Confusion, and having your thoughts read or muddled                  |
| Focus        | Illusions, sleep, and being blinded or thrown off balance            |
| Psyche       | Fear, control, and anything that acts on the will or the soul        |

Magic that affects an unwilling creature and fits none of these uses Psyche.

## Save Penalty

| Source                        | Now                                          | Draft                                        |
| ----------------------------- | -------------------------------------------- | -------------------------------------------- |
| Spells                        | Three times the modifier + half of Spellcraft ranks | Three times the casting ability modifier |
| Special ability of a class    | Three times the modifier + half of the level | Three times the ability modifier             |
| Special ability of a creature | Three times the modifier + half of Hit Dice  | Three times the ability modifier             |
| An effect that lists a DC     | Twice the amount above 10                    | No change                                    |

The parts from ranks and level have to go. The target no longer has ranks to answer them with, so at 20th level they would take another 20% from every save. **(mine)**

The enhancement bonus of an implement or weapon is still added where an ability says so.

## Dodge Reduction

Three times the attacker's Focus modifier (minimum 0) counts as Dodge Reduction on any attack it makes, including attacks with a spell. This does not apply to area effects. **(the amount is mine)**

Melee attacks also add one and a half times the attacker's Agility modifier (rounded down, minimum 0), decided after this went live. Melee has to get past Parry and Block as well.

This mirrors Dodge, which adds three times the Agility modifier. Sense Motive goes back to detecting lies, hunches, and resisting Feint.

# The Numbers

## Saves

The attacker has the highest casting ability for its level, and maximum Spellcraft ranks where those count.

| Level | Attacker | Target, now                        | Chance now | Draft |
| ----- | -------- | ---------------------------------- | ---------- | ----- |
| 1st   | +4       | +3 modifier, every rank            | 48%        | 47%   |
| 1st   | +4       | +0 modifier, no ranks              | 37%        | 38%   |
| 10th  | +6       | +5 modifier, every rank            | 57%        | 47%   |
| 10th  | +6       | +0 modifier, no ranks              | 22%        | 32%   |
| 20th  | +10      | +8 modifier, every rank            | 64%        | 44%   |
| 20th  | +10      | +1 modifier, no ranks              | 3%         | 23%   |

The best and worst saves at 20th level are 61% apart now, and 21% apart in the draft. A neglected save is a weakness and no longer close to an automatic failure, while a strong one is no longer close to safe.

Against a listed DC of 20, a +5 modifier saves 45% of the time and a +8 saves 54%, at any level.

## Dodge Reduction

| Attacker                              | Now | Draft |
| ------------------------------------- | --- | ----- |
| 1st level, +2 Focus, every rank       | 4   | 6     |
| 10th level, +3 Focus, every rank      | 14  | 9     |
| 20th level, +5 Focus, every rank      | 27  | 15    |
| 20th level, +10 Focus, every rank     | 35  | 30    |
| Any level, +0 Focus, no ranks         | 0   | 0     |

Dodge gets a little better at high levels, unless the attacker invests heavily in Focus.

## With the Attribute Rework

If scores move to an average of 30, percentile rolls use the whole score, so nothing needs to be multiplied:

- Save = 50 + your score - the attacker's score
- Dodge Reduction = the attacker's Focus score - 30 (minimum 0), and on melee attacks also half of their Agility score above 30. That draft currently uses a fifth of the Sense Motive bonus.

An effect that lists a DC would use the penalty from that draft, 30 + twice the amount above 10.

# What to Watch

1. **Focus may become too good.** It already gives extra reactions and Perception, and would gain Dodge Reduction and a save. If every attacker ends up wanting it, twice the modifier for Dodge Reduction is the first thing to try.
2. **Level only matters through ability scores.** The system runs to 40th level, and the increases gained along the way set high and low levels apart. The best modifier is about +15 at 40th level:

   | Attacker               | Target                          | Chance |
   | ---------------------- | ------------------------------- | ------ |
   | 1st level, +4          | 40th level, best score (+15)    | 83%    |
   | 1st level, +4          | 40th level, neglected (+1)      | 41%    |
   | 40th level, best (+15) | 1st level, +3                   | 14%    |
   | 40th level, best (+15) | 40th level, best score (+15)    | 50%    |
   | 40th level, best (+15) | 40th level, neglected (+1)      | 8%     |

   Only a score that is never raised stays open to low level attackers, which is part of the reward for spreading out increases.
3. **A dip is enough for the save penalty.** One level in a casting class with a high score gives the same penalty as a full caster.
4. **Spellcraft matters less.** It would only be used to hit with ranged spells.
5. **Large creatures.** They lose the ranks from their good save, so only their ability scores protect them.
6. **The funnel could come back.** It only stays away if effects are spread between the saves. The lists below are still about half Endurance, so new spells should favor Strength, Intelligence, and Focus.
7. **Undead and constructs** are immune to effects that need a Resilience save. Anything moved off Endurance below could now affect them, such as Implosion.

# Every Effect That Names a Save

This is each effect that names Willpower or Resilience now, by the save I would give it. All of the choices are mine. An asterisk marks one that moves away from the obvious match (Willpower to Psyche, Resilience to Endurance). A talent that doesn't name a save uses that of its spell.

## Strength

- **Spells:** Implosion\*, Telekinetic Lift\*, Telekinetic Sphere\*, Slow\*, Stasis\*
- **Classes and races:** Frenzied Roar\* (knocks prone), Clinging Weapon\* (letting go of it)

## Endurance

- **Spells:** Alter Other, Ash Rain, Blight Touch, Disruptive Touch, Exhausting Bleed, Necromatic Disruption Touch, Decaying Miasma, Hungry Darkness, Wall of Darkness, Life Thief, Life Link, Greater Life Link, Life Pact, Vampiric Touch, Plant Blight, Targeted Diminish, Searing Armaments, Sickening Vines, Transformation, Aquatic Form
- **Rituals:** Transfer Illness
- **Classes:** Biting Cold Stance, Greater Disruptive Touch, Demonic (the ability drain), Spirit Rip, Shoggoth (extending ailments), Bloody Impale, Shadow Strike, Death Shot, Weapon Master (bludgeoning), Frenzied Berserker (Storm of Souls), Hostile Voice
- **Combat abilities and feats:** Stunning Fist, Suplex
- **Races:** Venom Gland
- **Items:** Noxious Pouch, Putrefying Bag, every poison, and every drug
- **Rules:** every disease, Blood Drain, Execute, running, swimming, thirst and hunger, holding your breath, weather, stabilizing, Skeleton (4th level), Zombie (Highly Infectious)

## Intelligence

- **Spells:** Confusion\*, Glimpse Failure\*
- **Classes:** Shoggoth (causing confusion)\*
- **Items:** Infiltrator’s Mask\* (reading thoughts)

## Focus

- **Spells:** Blinding Light\*, Project\*, Shadow Duplicity\*, Sleep\*, Void Strike\*, and the sounds of Air Affinity\*
- **Items:** Obscuring Hat\*, Courage Balm (its penalty against illusions)\*

## Psyche

- **Spells:** Cause Fear, Command\*, Fearful Darkness, Looming Darkness, Howl of the Banshee\*, Mobile Illumination, Chronosink
- **Spells marked harmless:** Conjure Barrier, Elemental Shell, Elemental Weapon, Enhance Aspect, Instant Armor, Accelerate, Haste, Temporal Decree, Slow Fall
- **Rituals:** Greater Teleport, Recall, Resurrection
- **Classes:** Grim Knight (Fear Aura, and Greater Misfortune Aura\*), Angelic (the shaken half), Demonic (the shaken effect)\*, Blade Binder (Binder’s Mark\*, Reality Sphere), Frenzied Berserker (ending a frenzy), Silencing Strike
- **Races:** Cursed Object\*
- **Rules:** Demoralize with Intimidate\*, Shaken, Frightful Presence, Unnatural Aura
- **Drawbacks:** Packrat

Addiction asks for both saves now, and would use Endurance and Psyche.

# Bonuses That Need a New Home

| Now                                                              | Draft **(mine)**                                   |
| ---------------------------------------------------------------- | -------------------------------------------------- |
| Great Fortitude                                                  | Strength and Endurance saves                       |
| Steel Mind, Defiant Will                                         | Intelligence, Focus, and Psyche saves              |
| Analytical Mind                                                  | Intelligence in place of Psyche on Psyche saves    |
| Undaunted                                                        | Adds Strength to Psyche saves against fear         |
| Stalwart                                                         | Strength and Endurance saves                       |
| Indomitable                                                      | Intelligence, Focus, and Psyche saves              |
| Toughness, Augmented Heart, Wild Runner, Jockey, Stanching       | Endurance saves                                    |
| Unstoppable, Favored Terrain, Fortified Position, Work Animal    | Endurance saves                                    |
| Barbarian's bonus to the Resilience skill                        | Endurance saves                                    |
| Painkiller's penalty                                             | Endurance saves                                    |
| Battle Focus, Clear Mind, and the wizard's Steel Mind            | Intelligence, Focus, and Psyche saves              |
| Steel Savage: Steel Body, then Steel Mind                        | Strength and Endurance saves, then the other three |
| Willpower saves against Feint (Duelist niche and Duelist Stance) | Removed, as Feint is resisted with Sense Motive    |
| Born Leader                                                      | A new save of the same type as the effect          |

Bonuses to all saves, or against a type of effect such as poison or fear, don't change.

# Other Changes

- **Skills:** remove Willpower, Resilience, and the Save Skills section. The rules for running, hunger, breath, swimming, and stabilizing move from Resilience to Saving Throws. Ranks in Resilience no longer add rounds of held breath.
- **Skill ranks:** characters get no fewer, so there are more to spend elsewhere.
- **Creatures and companions:** no longer have a good and a bad save.
- **Undead:** still use Psyche in place of Endurance for Endurance saves.
- **Ability Scores:** each score lists its save, and Focus lists Dodge Reduction.
- **Spells that call for "a Willpower or Resilience save"** in Arcane Brutality and Whirling Dervish become "a save".

# Needs Your Decision

1. **Is three times the Focus modifier right for Dodge Reduction,** given what Focus already does?
2. **Are the lists above right?** The asterisks are the ones to look at first.
3. **Should this go into the live rules now, or together with the attribute rework?** It works with either set of scores.
