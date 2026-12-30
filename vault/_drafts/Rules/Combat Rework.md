---
share: false
---
Draft 4. Not published, and none of the live rules have changed. The first part is rules text, written to be moved into the live pages once it's settled. The rest is for us: conversion, math, and what's still open. Every number here is a starting point.

# The Short Version

- Attacks use percentile dice. Melee attacks hit automatically, ranged attacks roll to hit.
- The defender then rolls **Dodge**, **Parry**, and **Block** in that order, using each one they qualify for. The first success stops the attack.
- Armor takes off a small flat amount, then a set amount for every 10 damage remaining.
- Damage Reduction and elemental Resist become one system.
- **Melee**, **Ranged**, and **Spellcraft** are skills, and replace Base Attack Bonus and save attack rolls.
- Saving throws are rolled by the defender, the same way as a defense. Dodge replaces saves against area effects.
- A turn has 4 AP for actions and a separate pool of MP for movement, with one attack action per turn.
- Weapon damage, critical multipliers, and hit points stay as they are today, and will be reviewed later.

# Rules Text

## Percentile Checks

Some rolls are made as a percentile check. A percentile check has a chance of success, written as a percentage. Roll d100; if the result is equal to or lower than the chance, the check succeeds. A result of 00 is read as 100.

A creature with a chance of 100% or higher succeeds without rolling. A creature with a chance of 0% or lower fails without rolling. Modifiers are added to or subtracted from the chance, not the die result.

## Combat Skills

Melee, Ranged, and Spellcraft are combat skills. They use skill ranks as other skills do, but are used in the rules below rather than to make skill checks.

**Combat skill bonus** = ranks + three times the ability modifier + 5 if trained + other modifiers

| Skill      | Ability          | Used For                                                         |
| ---------- | ---------------- | ---------------------------------------------------------------- |
| Melee      | Strength         | Parrying, and overcoming the defenses of others in melee         |
| Ranged     | Agility          | Hitting with ranged attacks                                      |
| Spellcraft | Casting Ability  | Hitting with spells that make an attack, and overcoming saves    |

An ability that allows a creature to use a different ability modifier on attack rolls with a weapon, such as the Weapon Finesse minor perk, applies to the combat skill when using that weapon.

### Combat Skill Ranks

| Class Type | Free Ranks Each Level                                          |
| ---------- | -------------------------------------------------------------- |
| Martial    | 1 rank in Melee and 1 rank in Ranged                           |
| Hybrid     | 1 rank in Melee, Ranged, or Spellcraft, chosen each level      |
| Casting    | 1 rank in Spellcraft                                           |

A class may list a different progression than its type. Any creature may also invest its own ranks in a combat skill: physical ranks for Melee and Ranged, mental ranks for Spellcraft.

The maximum ranks a creature can have in Melee or Ranged is equal to its levels in martial and hybrid classes plus half its levels in casting classes. The maximum ranks in Spellcraft is equal to its levels in casting and hybrid classes plus half its levels in martial classes. Both are rounded down, to a minimum of 1.

## A Combat Turn

At the start of its turn a creature gains **4 AP** and Movement Points (**MP**) equal to its speed divided by 5. A creature with a speed of 30 feet has 6 MP. Unspent AP and MP are lost at the end of the turn.

### Movement

| Movement                              | Cost |
| ------------------------------------- | ---- |
| Move 5 feet                           | 1 MP |
| Move 5 feet through difficult terrain | 2 MP |

| Shift                                 | 3 MP |

A creature may move and act in any order, and may split its movement between actions.

**Shift**: The creature moves 5 feet without provoking attacks of opportunity. A creature cannot Shift through difficult terrain, or if it has fewer than 3 MP remaining.

An effect that allows a creature to move 5 feet instead grants 1 MP to be spent immediately.

### Ends Movement

Some actions are marked as **Ends Movement**. When a creature takes one of these actions, it loses its remaining MP. MP granted by another effect after the action may be spent as normal.

### Attack Actions

A creature may take one attack action each turn. Casting a spell that makes an attack uses this attack action, and Ends Movement. Attacks granted by other effects, including attacks of opportunity, do not count against this limit and do not end movement.

#### Attack (1 AP, Ends Movement)

Make one attack with a weapon.

#### Off-Hand Attack (2 AP, Ends Movement)

Make one attack with a weapon held in your off-hand. You may only take this action after taking the Attack action with a different weapon on the same turn. An Off-Hand Attack follows the same rules as an Attack, but has its own limit of once each turn.

### Other Actions

Each of these actions can be taken only once each turn, unless it says otherwise. The same spell cannot be cast more than once each turn.

| Action        | Cost | Ends Movement | Effect                                                                 |
| ------------- | ---- | ------------- | ---------------------------------------------------------------------- |
| Aid           | 1 AP | No            | As today, with a bonus of 10 to an attack or defense, or 2 to a skill check |
| Feint         | 1 AP | No            | As today                                                               |
| Total Defense | 1 AP | No            | +20 to all defenses until the start of your next turn. You do not threaten any spaces |
| Use a Skill   | 1 AP | No            | As the skill describes, unless the skill lists a different cost        |
| Second Wind   | 2 AP | No            | As today                                                               |
| Dash          | 2 AP | -             | Gain MP equal to your speed divided by 5                               |

**Dash**: A creature cannot Dash if it has taken any other action this turn, and cannot take any other action for the rest of the turn. Movement, including Shift, is still allowed. Dash may be taken twice in the same turn.

## Melee and Ranged Attacks

Every attack is either a melee attack or a ranged attack.

A **melee attack** is an attack made with a melee weapon, unarmed strike, or natural weapon against a target within the attacker's reach. An attack made with a reach weapon is a melee attack.

A **ranged attack** is an attack that leaves the attacker and travels to its target. This includes projectiles, thrown weapons, and spells that launch a projectile. An attack is a ranged attack even if the target is adjacent to the attacker.

### Resolving an Attack

1. **Hit**: A melee attack hits automatically. A ranged attack must succeed at a check to hit.
2. **Defend**: If the attack hits, the target attempts each defense it qualifies for: Dodge, then Parry, then Block. The first success avoids the attack, and no further defenses are rolled.
3. **Critical Hit**: If every defense fails, check the last defense rolled against the weapon's critical range.
4. **Damage**: Roll damage, subtract the target's Damage Reduction and Armor, and apply the remainder.

### Ranged Checks

The chance to hit with a ranged attack is:

**50 + Ranged skill bonus + the weapon's enhancement bonus**

A spell uses Spellcraft in place of Ranged, and the enhancement bonus of the implement.

Each ranged weapon lists an effective range and a maximum range. Unless a weapon says otherwise, its effective range is half its maximum range.

| Distance                | Chance to Hit             |
| ----------------------- | ------------------------- |
| Up to effective range   | Full                      |
| Up to maximum range     | Half (rounded down)       |
| Beyond maximum range    | The attack cannot be made |

Apply situational modifiers after halving the chance for range.

| Situation                              | Modifier |
| -------------------------------------- | -------- |
| Target has soft cover                  | -10      |
| Target has cover                       | -20      |
| Target has improved cover              | -40      |
| Target has concealment                 | -20      |
| Target has total concealment           | -50      |
| Target is engaged in melee             | -20      |
| Attacker is threatened by the target   | -20      |
| Attacker is on higher ground           | +5       |

For every full 10% the final chance to hit exceeds 100%, the attack's critical range is increased by 5%.

## Defenses

Defending does not require an action. A creature that qualifies for more than one defense may roll them together, reading them in order.

| Defense | Chance                                                                                                   | Usable Against                    |
| ------- | -------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Dodge   | 30 + three times your Agility modifier - the weapon's Dodge Reduction | Any attack, and area effects |
| Parry   | 30 + your Melee skill bonus - the attacker's Melee skill bonus - the weapon's Parry Reduction | Melee attacks                     |
| Block   | Set by the shield                                                                                        | Melee and ranged attacks          |

A creature's chance with a single defense can never be higher than 75%.

**Dodge and Parry Reduction**: A weapon's enhancement bonus counts as both Dodge Reduction and Parry Reduction, as does an implement's when casting a spell. Some weapons are harder to avoid and list an additional amount, which is added to this.

**Enhancement Bonuses**: The enhancement bonus of a weapon used to Parry, or a shield used to Block, is added to that defense.

**Flat-Footed**: A creature that is Flat-Footed, helpless, or unaware of the attack cannot attempt a defense.

### Dodge

A creature in heavy armor halves its chance to Dodge, after all other modifiers.

When a creature is caught in an area effect that allows a Dodge, a success halves the damage and avoids any other effect. An ability such as Evasion causes a success to avoid the damage entirely.

### Parry

A creature must be wielding a melee weapon to Parry. An unarmed strike or natural weapon may only be used to Parry other unarmed strikes and natural weapons. A creature cannot Parry a touch attack, or a weapon made for a creature two or more size categories larger than itself.

### Block

The skill of the attacker does not affect a Block. A creature cannot Block a touch attack. While wielding a shield, a creature also gains the listed Damage Reduction, which stacks with all other Damage Reduction.

| Shield       | Block | Damage Reduction |
| ------------ | ----- | ---------------- |
| Buckler      | 10%   | -                |
| Light Shield | 15%   | DR 1 (physical)  |
| Heavy Shield | 20%   | DR 2 (physical)  |
| Tower Shield | 25%   | DR 3 (physical)  |

### Defense Modifiers

| Situation                                 | Modifier to All Defenses |
| ----------------------------------------- | ------------------------ |
| Defender has cover against a melee attack | +20                      |
| Defender used Total Defense               | +20                      |
| Defender is fighting defensively          | +15                      |
| Attacker is fighting defensively          | +20                      |
| Defender is flanked                       | -10                      |

Concealment against a melee attack uses its normal miss chance, rolled before the target attempts a defense.

## Critical Hits

An attack becomes a critical hit when the last defense roll attempted fails and falls within the weapon's critical range. If the target does not attempt a defense, the attacker rolls d100 and compares it to the same range.

| Weapon's Critical Range | Defense Roll |
| ----------------------- | ------------ |
| 20                      | 96-100       |
| 19-20                   | 91-100       |
| 18-20                   | 86-100       |

Critical multipliers are unchanged.

## Saving Throws

When an effect calls for a saving throw, the target rolls a percentile check to resist it. The creature using the effect does not roll.

**Chance to save** = 50 + base save bonus + three times the ability modifier - three times the caster's casting ability modifier - half the caster's Spellcraft ranks

A creature's chance to save can never be higher than 75%.

| Save       | Ability              | Resists                                     |
| ---------- | -------------------- | ------------------------------------------- |
| Mental     | Intelligence or Focus | Illusions, charms, and mental control      |
| Resilience | Endurance or Psyche  | Poison, disease, and effects on the body    |

Effects that a creature would avoid by moving out of the way use Dodge instead of a saving throw.

### Spells

A spell affects a creature in one of three ways:

- **Attack**: The spell launches a projectile or requires a touch. It is resolved as an attack using Spellcraft.
- **Area**: The spell fills an area. Each creature in the area may attempt to Dodge.
- **Save**: The spell affects a creature directly. The creature attempts a saving throw.

## Damage

Weapon damage is unchanged for now.

### Damage Reduction

Damage Reduction (DR) reduces the damage of each hit by a flat amount. It lists the damage it applies to, followed by any exceptions.

- **DR 5 (physical)** reduces all physical damage by 5.
- **DR 5 (physical, except slashing)** reduces physical damage by 5, unless the damage is slashing.
- **DR 15 (fire)** reduces fire damage by 15.

If a creature has Damage Reduction from more than one source, only the highest applies unless a source says that it stacks.

### Armor

A suit of armor grants Damage Reduction against physical damage, and an Armor Rating. After subtracting Damage Reduction, reduce the remaining physical damage by the Armor Rating for every full 10 points of damage. An attack that hits always deals at least 1 damage.

| Armor                                              | Damage Reduction | Armor Rating |
| -------------------------------------------------- | ---------------- | ------------ |
| Padded Shirt, Leather, Studded Leather             | -                | 1            |
| Hide, Chain Shirt, Spider Silk Suit                | DR 1 (physical)  | 2            |
| Breastplate, Armored Coat                          | DR 1 (physical)  | 3            |
| Chainmail, Banded Mail, Lamellar, Tatami-do        | DR 2 (physical)  | 4            |
| Full Plate                                         | DR 2 (physical)  | 5            |
| Fortress Plate                                     | DR 3 (physical)  | 6            |

The Damage Reduction of armor stacks with all other Damage Reduction, and increases by 1 for every 2 points of the armor's enhancement bonus. Touch attacks and elemental damage ignore the Armor Rating and Damage Reduction of armor and shields.

Example: A creature in full plate is hit for 47 damage. DR 2 reduces this to 45, which contains four full 10s. The Armor Rating of 5 removes 20 more, and the creature takes 25 damage.

Armor Redirection is removed. Armor does not lose hit points from attacks against its wearer.

## Example of an Attack

A 5th level fighter with a Strength modifier of +6 attacks a 5th level hobgoblin warrior with a greatsword (2d6, 19-20/x2). The fighter's Melee is 28 (5 ranks + 18 + 5). The hobgoblin has a Melee of 22, an Agility modifier of +2, and is wearing a breastplate.

The fighter moves 20 feet for 4 MP, then spends 1 AP on an Attack, which hits automatically. The hobgoblin can Dodge at 36% (30 + 6) and Parry at 24% (30 + 22 - 28). It rolls both together: a 61 for Dodge and a 47 for Parry. Both fail. The Parry was the last defense, and 47 is not within 91-100, so the attack is not a critical hit.

The fighter rolls 2d6 + 9 for a total of 16. The breastplate's DR 1 reduces this to 15, and its Armor Rating of 3 removes 3 more. The hobgoblin takes 12 damage.

The fighter has 3 AP left, but has lost its remaining 2 MP by attacking.

# Defensive Magic

These are design guidelines for the spell rework, rather than rules text.

A caster's own Dodge falls from about 36% to 26% over 40 levels, with no Parry or armor behind it, so magic has to cover the gap. How a defensive spell works should decide who it can be cast on:

| Effect                                             | Can Be Cast On | Reason                                                          |
| -------------------------------------------------- | -------------- | --------------------------------------------------------------- |
| Temporary hit points                               | Anyone         | Worth the same to everyone                                      |
| Damage Reduction, barriers                         | Anyone         | Highest applies, so it doesn't pile up on armor's own reduction unless we say so |
| Extra chance to avoid (images, blur, concealment)  | Self only      | Multiplies with Dodge and Parry                                 |

**Decoy** already works like mirror image and is already Personal. **Blur** can currently target anyone and reaches a 50% miss chance. An Agility rogue with Dodge and Parry stops 62% to 76% of melee attacks, and would stop 81% to 88% with a full Blur, so it should become Personal or lose its scaling when cast on others.

# Conversion

| Existing Text                                               | Becomes                                             |
| ----------------------------------------------------------- | --------------------------------------------------- |
| Prerequisite: Base Attack Bonus +N                          | Twice N ranks in Melee or Ranged                    |
| An effect that scales with Base Attack Bonus                | Half your ranks in the combat skill used            |
| A lasting +1 to attack rolls (enhancement, training, size)  | 1%                                                  |
| A temporary +1 to attack rolls (higher ground, aid)         | 5%                                                  |
| A temporary +1 to AC                                        | +5 to all defenses                                  |
| Range increment                                             | Effective range 2 increments, maximum range 4       |
| DR 5/slashing                                               | DR 5 (physical, except slashing)                    |
| DR 5/-                                                      | DR 5 (physical)                                     |
| Resist 3 Fire                                               | DR 15 (fire)                                        |
| Armor bonus                                                 | Armor Rating of half the bonus                      |
| Physical save or save attack using Agility, Reflex save     | Dodge                                               |
| Spell or class ability costing AP                           | 1 AP less, minimum 1                                |
| Aid, Feint, Total Defense, Use a Skill                      | 1 AP                                                |
| Second Wind                                                 | 2 AP                                                |
| Move, 5-foot step                                           | MP                                                  |
| Shift                                                       | 3 MP                                                |
| Run                                                         | Dash                                                |
| Charge                                                      | Removed                                             |

An attack bonus on a melee attack lowers the target's Dodge and Parry, as there is no roll to hit for it to add to.

The AP conversion is a placeholder until spells are reviewed one by one. It puts today's 4 AP spells at 3 and 3 AP spells at 2. Spell points stay as the main cost of a strong but cheap spell.

**Not changed yet**: Maneuvers and skill checks stay on the d20. Strength-based Physical saves are only used against maneuvers and similar effects, so they should be settled together. MSB uses half your Melee ranks in place of Base Attack Bonus.

## Two-Weapon Fighting (Combat)

Most feats will be converted later, but this one is needed for the Off-Hand Attack to work as intended.

**Prerequisite**: 4 ranks in Melee or Ranged

**Benefit**: The AP cost of your Off-Hand Attack is reduced to 1.

# The Math

This is calculated from the rules, not playtested. It assumes same-level opponents with matching magic items, and no feats, class features, or defensive magic.

## Chance to Stop a Melee Attack

| Defender                          | 1st | 5th | 10th | 20th | 30th | 40th |
| --------------------------------- | --- | --- | ---- | ---- | ---- | ---- |
| Full plate, two-handed weapon     | 43%  | 42%  | 43%  | 43%  | 43%  | 44%  |
| Full plate, heavy shield          | 54%  | 54%  | 56%  | 57%  | 59%  | 61%  |
| Agility rogue, Dodge only         | 45%  | 47%  | 49%  | 55%  | 59%  | 65%  |
| Agility rogue, Dodge and Parry    | 62%  | 63%  | 64%  | 69%  | 71%  | 76%  |
| Wizard, Dodge only                | 36%  | 35%  | 34%  | 31%  | 29%  | 26%  |

## Chance to Save

| Target                                       |       | 1st | 5th | 10th | 20th | 30th | 40th |
| -------------------------------------------- | ----- | --- | --- | ---- | ---- | ---- | ---- |
| Maximum save points, best ability            | Today | 62% | 66% | 70%  | 81%  | 86%  | 93%  |
|                                              | Draft | 52% | 53% | 54%  | 57%  | 59%  | 62%  |
| Half the maximum save points, no ability     | Today | 34% | 26% | 20%  | 9%   | 4%   | 0%   |
|                                              | Draft | 36% | 32% | 28%  | 18%  | 11%  | 1%   |

# Side Effects to Know About

- **Fights are much longer until damage is reviewed.** One attack per turn at today's damage and hit points is well short of today's pace, so this draft isn't ready to playtest.
- **Agility characters get harder to hit as they level**, as only the weapon lowers Dodge.
- **Hybrids can now raise Spellcraft at full speed**, where Spell Prowess Bonus only counts casting levels today.
- **Saves against strong casters are harder to pass** than today for characters who specialize in them.

# Open Questions

1. **How do damage and hit points change?** Set aside for now. Ideas so far: Strength mattering more in melee, projectile weapons using Agility so crossbows are viable, and slower hit point growth that keeps the Hit Die important.
2. **Should Spellcraft be split in two**, one skill for spells that attack and one for spells that allow a save? The draft uses one, as most casters use both kinds and a split would cost them twice the ranks for the same job.
3. **What replaces the save bonus from Resist?** Resist 1 also gives +1 to saves today. The draft drops it.
4. **Which weapons get Dodge or Parry Reduction?** Every 10% lowers Dodge or Parry by the same amount. The attacker's own ability scores could be added later if this isn't enough.
5. **How many ranks does each class get?** The draft assumes fixed physical and mental ranks by class, in place of ranks from ability modifiers.
6. **What can the other skills do in a fight?** Early ideas: Acrobatics to leave a threatened space, Athletics for maneuvers, Bluff and Sense Motive for feints, Medic for healing.
7. **Is Total Defense too strong at 1 AP?** Today it costs 3 of 5 AP, so it can't be combined with an attack. At 1 AP it can be used every turn alongside one. At 1st level, +20 raises the chance to stop a melee attack from 43% to 64% for a fighter in full plate, 54% to 78% with a heavy shield, and 62% to 83% for an Agility rogue.
8. **What does the Parry feat become**, along with Two-Weapon Fighting, Cleave, and other feats about extra attacks?

# What This Touches

| Term                                   | Notes | Mostly In                       |
| -------------------------------------- | ----- | ------------------------------- |
| AP costs                               | 331   | Spells, talents, class features |
| Base Attack Bonus                      | 190   | Feats 106, Classes 35           |
| Attack rolls                           | 163   | Classes 39, Feats 35, Rules 29  |
| AC or Armor Check                      | 155   | Classes 44, Rules 27, Magic 26  |
| Save attacks                           | 154   | Magic 87                        |
| Additional, bonus, or off-hand attacks | 60    | Feats 27, Classes 20            |
| Charge                                 | 31    | Feats, racial feats, class features |
| Agility-based Physical and Reflex saves | 51   | Not yet sorted                  |

A note can be counted in more than one row.

Suggested order: settle the open questions, rewrite the Combat Rules pages, convert armor, shields, and weapons, then casting, then feats, then classes.
