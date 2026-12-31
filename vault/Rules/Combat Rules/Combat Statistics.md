---
share: true
---
This section details the dice rolls and statistics that determine success in combat.

## Percentile Checks

Attacks, defenses, saving throws, and skill checks are made as a percentile check. A percentile check has a chance of success, written as a percentage. Roll a d100; if the result is equal to or lower than the chance, the check succeeds. A result of 00 is read as 100.

A creature with a chance of 100% or higher succeeds without rolling. A creature with a chance of 0% or lower fails without rolling.

Bonuses and penalties to a percentile check are added to or subtracted from the chance, not the result of the die.

### Degrees of Success

Every full 10 points between the result of a percentile check and its chance is one degree of success, or one degree of failure if the check failed. When an effect refers to the degrees of success of an attack, spell, or ability, use the degrees by which the target failed its defense or saving throw.

## Resolving an Attack

1. **Hit**: A melee attack hits automatically. A ranged attack must succeed at a percentile check to hit.
2. **Defend**: If the attack hits, the target attempts each defense it qualifies for: Dodge, then Parry, then Block. The first success avoids the attack, and no further defenses are rolled.
3. **Critical Hit**: If every defense fails, check the last defense rolled against the weapon's critical threat range.
4. **Damage**: Roll damage, subtract the target's Damage Reduction and then its Armor Rating, and apply the remainder.

See the [[Attacks]] page for the difference between melee and ranged attacks.

### Chance to Hit

A melee attack does not require a check to hit. The chance to hit with a ranged attack is:

50 + Ranged skill bonus + the weapon's enhancement bonus

A spell that makes a ranged attack uses the Spellcraft skill in place of Ranged, and the enhancement bonus of the caster's implement in place of a weapon's. See the [[Skills]] page for how combat skills are determined.

For every full 10% the final chance to hit exceeds 100%, the attack's critical threat range is increased by 5%.

### Bonuses and Penalties to Attacks

Some effects and situations grant a bonus or penalty to an attack.

- For a ranged attack, the bonus or penalty is applied to the chance to hit.
- For a melee attack, a bonus is subtracted from all of the target's defenses against that attack, while a penalty is added to them.

### Rolling an Attack Twice

Some effects allow an attack to be rolled more than once, taking the better or worse result.

- For a ranged attack, the check to hit is rolled more than once.
- For a melee attack, the target rolls each of its defenses more than once. The better result for the attacker is the worse result for the target.

## Critical Hits

An attack becomes a critical hit when the target's last defense roll fails and the result falls within the weapon's critical threat range. If the target does not attempt a defense, the attacker rolls a d100 and compares the result to the same range. An attack that is avoided by a defense is never a critical hit.

### Critical Multipliers

When an attack is a critical hit, usually this results in additional damage added to the attack. The additional damage from a critical hit is determined by a weapon’s critical multiplier, which indicates the amount of increase from base weapon damage and the weapon’s enhancement bonus (for example: a x3 multiplier on a 1d6 base damage weapon would roll 3d6 for the weapon damage and add the weapon’s enhancement bonus to the damage three times). Unless otherwise specified,  no additional dice, modifiers, abilities, or bonuses are multiplied by this critical (such as a melee weapon’s strength modifier bonus damage). If a weapon or attack does not specify a critical multiplier, the multiplier is x2.

### Critical Threat Range

A weapon's critical threat range is specified in its statistical breakdown. If a weapon or attack does not specify a critical threat range, its critical threat range is 20.

| Critical Threat Range | d100 Result |
| --------------------- | ----------- |
| 20                    | 96-100      |
| 19-20                 | 91-100      |
| 18-20                 | 86-100      |

Each increase of 1 to a weapon's critical threat range increases the range of results by 5.

Examples:

A +1 weapon with 1d8 base damage and a critical range of 19-20/x2 strikes a creature with a 40% chance to Dodge and no other defenses. If the creature rolls a 72, the attack deals normal damage. If the creature rolls a 94, the attack is a critical hit and deals double weapon damage (2d8+2, plus additional modifiers).

### Spells and Critical Hits

Any spell or other ability that makes an attack (whether melee or ranged) can critically hit if it also would deal damage on a successful hit. Unless otherwise specified, spells have a 20/x2 critical range and multiply both the spell’s base damage and the enhancement bonus of the implement for the purpose of determining the total damage of a critical hit. Spells that call for a saving throw, affect an area, or simulate maneuvers cannot critically hit.

## Stamina

Stamina is a pool that all martial classes have access to. Most stamina pools are Endurance modifiers plus their levels in martial classes. All classes have a type such as martial, hybrid, or magic, allowing a player to quickly identify what is a martial class to be counted for this progression. When multiclassing the initial Endurance bonus is not added more than once, and if a class allows for a different ability modifier than Endurance you use the higher of the two stats to determine the total stamina pool (such as a class allowing Focus for Stamina mixed with a class that uses the normal Endurance would use Focus if it was higher than their Endurance, and would not add both their Endurance and Focus for uses per day).

Temporary adjustments to an ability score, such as through bonuses or penalties, do not affect a creature's current or maximum stamina points. Permanent adjustments to an ability score may increase the maximum but do not grant bonus stamina until the creature properly rests to regain the stamina. Permanent adjustments that reduce the maximum only reduce a creature's current stamina if the maximum would become lower than the creature's current stamina, reducing the current to the maximum value currently for the stamina.

### List of Universal Stamina Abilities

Creatures with a Stamina or Mystic Pool may use the following abilities: 
- **Second Wind**: As a 2 AP action you may spend one stamina to grant yourself temporary hit points equal to your Endurance modifier multiplied by your MPB plus an additional 8; and these temporary hit points last for 1 minute. This ability may only be used if you’re injured and cannot raise your current hit points plus these temporary hit points to be higher than your total hit points. You must take a short rest before you use this ability again.
- **Extra Effort**:As a reaction you may spend one stamina to add an additional 1d6 to a single Strength, Agility, or Endurance based skill check (such as swim or acrobatics). At 5 MPB may instead add 1d6 + a quarter of your rank bonus in Melee to these rolls. This bonus may be added after the skill check has been made, but before the result of the roll has been revealed.
- **Marching Stamina**: You may spend 1 stamina each time you fail a check to avoid becoming fatigued while performing a forced march to avoid the fatigued condition.
- **Roll With It**: You may spend 1 stamina once per round as reaction to reroll a failed Dodge, though you must keep the new result even if its worse. If the new roll fails by one degree or less you may convert all the damage from the attack into nonlethal damage, failure by more than one degree converts half of the damage to nonlethal.<br>You may only use this ability while unarmored, unencumbered, and not carrying a shield.
- **Unarmored Duelist**: On your turn, as long as you have at least 1 stamina, as reaction you may designate a single foe; once designated you may roll twice and take the better result on Dodge and Parry rolls against attacks originating from the designated target. This lasts until you designate a new target as a reaction.<br>You may only use this ability while unarmored, unencumbered, and not carrying a shield.

## Defenses

When a creature is hit by an attack it attempts each defense it qualifies for in the order of Dodge, Parry, and Block, stopping at the first success. Defending does not require an action or a reaction. A creature that qualifies for more than one defense may roll them together, reading them in order.

| Defense | Chance                                                                               | Usable Against                          |
| ------- | ------------------------------------------------------------------------------------ | --------------------------------------- |
| Dodge   | 30 + three times your Agility modifier - the attack's Dodge Reduction                | Any attack, and most area effects       |
| Parry   | 30 + your Melee skill bonus - the attacker's Melee skill bonus - the attack's Parry Reduction | Melee attacks, except touch attacks |
| Block   | Set by the shield                                                                    | Any attack, except touch attacks        |

A creature's chance to succeed with a single defense can never be higher than 75%.

A creature that is Flat-Footed cannot Dodge, but may still Parry and Block. A creature that is helpless cannot attempt any defense.

### Dodge and Parry Reduction

The enhancement bonus of a weapon counts as both Dodge Reduction and Parry Reduction, as does the enhancement bonus of an implement when making an attack with a spell. Some weapons are harder to avoid and list an additional amount, which is added to this.

Three times the attacker’s Focus modifier (minimum 0) also counts as Dodge Reduction on any attack it makes, including attacks with a spell. On melee attacks, one and a half times the attacker's Agility modifier (rounded down, minimum 0) is added as well. Neither applies to area effects.

### Dodge

Dodging is avoiding an attack entirely. A creature wearing heavy armor halves its chance to Dodge, after all other modifiers.

When a creature is caught in an area effect that allows a Dodge, a success halves the damage and avoids any other effect. An ability such as Evasion causes a success to avoid the damage entirely.

### Parry

Parrying is turning a blow aside with a weapon. A creature must be wielding a melee weapon to Parry, and adds the enhancement bonus of that weapon to its chance. An unarmed strike or natural weapon may only be used to Parry other unarmed strikes and natural weapons. A creature cannot Parry a weapon made for a creature two or more size categories larger than itself.

### Block

Blocking is placing a shield between yourself and an attack. A creature must be wielding a shield to Block, and adds the enhancement bonus of that shield to its chance. The skill of the attacker does not affect a Block. See [[Armor and Shields]] for the Block of each shield.

### Other Modifiers

- Deflection Bonus: Magical deflection effects ward off attacks. A deflection bonus is added to all of a creature's defenses.
- Dodge Bonuses: Dodge bonuses represent actively avoiding blows, and are added to a creature's chance to Dodge. Unlike most sorts of bonuses, dodge bonuses stack with each other.
- Size Modifier: You receive a bonus or penalty to your Dodge based on your size. (See the [[Creature Size]] chart under Basic Rules)

### Touch Attacks

Some attacks may bypass armor, including shields and natural armor. The attacker need only touch a foe for such attacks to take full effect. The attacker makes a touch attack, which may be a melee or ranged touch attack based on the effect calling for the touch attack.

The only defense a creature may attempt against a touch attack is Dodge. A touch attack ignores the target's Armor Rating, as well as any Damage Reduction granted by its armor or shield.

## Damage

When an attack succeeds, it deals damage. The type of weapon, spells, or ability used determines the amount of damage you deal. Damage reduces a target’s current hit points.

### Minimum Damage

If penalties reduce the damage result to less than 1, a hit still deals 1 point of nonlethal damage.

### Damage Reduction (DR)

Some creatures, abilities, and items are capable of ignoring a portion of the damage from a hit. The numerical part of damage reduction (DR) is the amount of damage ignored from each hit. This is followed by the types of damage it applies to, and any exceptions.

- DR 5 (physical) reduces all physical damage by 5.
- DR 5 (physical, except slashing) reduces physical damage by 5, unless the damage is slashing.
- DR 15 (fire) reduces fire damage by 15.

Damage reduction can reduce the damage of a hit to 0. Whenever damage reduction completely negates the damage from an attack, it also negates most special effects that accompany the attack, such as a monk’s stunning fist, and injury-based poison. Effects such as bleed are only negated if the triggering attack was required to apply, abilities that unconditionally apply bleed are unaffected; in addition damage reduction only affects damage from an attack or spell and not ongoing damage.

Attacks that deal no damage because of the target’s damage reduction do not disrupt spells. Spells that deal physical damage count as magical for the purposes of overcoming damage reduction.

If a creature has damage reduction from more than one source that would apply to the same damage, only the highest applies. The damage reduction granted by shields and by the enhancement bonus of armor is an exception, and stacks with all other damage reduction.

### Armor Rating

Armor grants an Armor Rating. After subtracting damage reduction, reduce the remaining physical damage of an attack by the Armor Rating for every full 10 points of physical damage the attack dealt before damage reduction. If the attack dealt less than 10, reduce it by the Armor Rating once. An attack cannot be reduced below 1 damage by an Armor Rating.

Example: A creature in full plate (Armor Rating 5) with a heavy shield (DR 2) is hit for 47 damage, which contains four full 10s. DR 2 reduces this to 45, the Armor Rating reduces it by a further 20, and the creature takes 25 damage. A hit for 8 damage would be reduced to 6 by the shield, then by 5 from the Armor Rating, and the creature takes 1 damage.

Many creatures are protected by thick fur, hide, or scales, which gives them a natural Armor Rating (see [[Creating Creatures]]). A natural armor bonus increases a creature's natural Armor Rating by half the bonus (rounded down); a creature without a natural Armor Rating is treated as having one of 0. A natural Armor Rating can't be higher than 6.

A creature with an Armor Rating from more than one source, such as natural armor and worn armor, uses the highest.

### Armor Penetration

Some weapons, such as crossbows, have an Armor Penetration. The Armor Rating of any armor the target wears is treated as that much lower against the attack, to a minimum of 1. Armor with an Armor Rating of 1 or lower is unaffected, as are other sources such as natural armor, shields, and damage reduction.

Example: A heavy crossbow (Armor Penetration 2) hits a creature in full plate for 47 damage. The Armor Rating of 5 is treated as 3. This reduces the damage by 12, and the creature takes 35 damage.

### Damage Types

Damage is usually either Physical Damage or Elemental damage. The damage type is usually important for determining the interaction with a creature's defense and resistances in the form of DR they may possess; though other special interactions may exist.

See the [[Damage Types]] rule page for more detailed information on each damage type.

### Strength Bonus

When you hit with a melee weapon, or a weapon with the bow or thrown weapon keyword, add your Strength modifier to the damage result. A bow adds only half of your Strength modifier, to a maximum of +5, and a thrown weapon adds only half of your Strength modifier, even when thrown with two hands. Strength penalties are not halved.

### Agility Bonus

When you hit with a ranged weapon, including a thrown weapon, add your Agility modifier to the damage result. This is in addition to any Strength modifier the weapon adds, and is never multiplied for wielding the weapon in two hands. Splash weapons and spells don’t add it.

### Wielding a Weapon Two-Handed

When you deal damage with a weapon that you are wielding two-handed, you add 1-1/2 times your Strength bonus (Strength penalties are not multiplied). You don’t get this higher Strength bonus, however, when using a light weapon with two hands.

Despite being held in two hands, bows by default only add half of your Strength modifier (maximum +5), with some dealing more based on the individual weapon. Composite bows and warbows add 1-1/2 times this amount, for a maximum of +7.

### Wielding a Double Weapon

When you deal damage with a double weapon, you add 1-1/2 times your Strength bonus on the main hand attack (Strength penalties are not multiplied). You still deal normal damage with your off-hand attacks made with a double weapon.

### Ability Damage/Drain

Certain creatures and magical effects can cause temporary or permanent ability damage (a reduction to an ability score). More details can be found under status conditions.

## Hit Points

All creatures and even objects have hit points, representing how much damage a creature can take before they are knocked unconscious or even killed. Creatures are not impaired by a loss of hit points until their hit points drop to 0 or lower. A character at 0 or fewer hit points gains the disabled condition while a creature at -1 or lower instead gains the dying condition.

### Loss of Hit Points

Most attacks that successfully hit will deal an amount of hit point damage. Any time a creature takes damage, the damage is subtracted from their current hit point total.

### Disabled

Once a creature’s hit points reaches 0 they are disabled, gaining the staggered condition. In addition any action that costs 2 or more AP will deal 1 damage to you after the action has completed; this means if the action did not increase their hit points they will be at -1 hit points and begin dying. Movement may be taken while disabled without causing additonal injury.

This condition is removed as soon as the creature’s hit points are brought above 0 hit points. A creature below -1 hit points or lower that is healed up to 0 can also recover from dying into being disabled again, though additional healing can remove the disabled effect as normal.

### Dying

When a creature’s hit point total is negative they are considered dying. A dying character immediately falls unconscious and can take no actions. While dying, and not stable, the creature will lose 1 hit point at the start of their turn each round until they become stable.

### Death

A creature dies when their current hit points become low enough to meet or exceed their death threshold.

A creature’s death threshold is their Endurance score plus the number of hit dice they possess; for example a creature with a 14 Endurance and 4 hit dice would have a 18 death threshold, thus would die a -18 hit points or lower.

A creature may also die if their Endurance maximum hit points are reduced to 0 or lower through ability damage or ability drain.

While death may be the end for most, some types of rare or powerful magic can prevent and even undo death.

### Dead Creatures

A dead creature cannot act and is otherwise treated as an object. A dead creature is not the same as an undead creature can still act and is not treated as an object. When a creature dies in combat they are removed from the turn order, and if brought back to life in combat must roll initiative again as if they had just joined the combat.

Spells and abilities that are not maintained through concentration persist beyond the creature’s death until they run their course; though should the creature return to life may dismiss such spells and abilities if they normally would be able to.

The condition of a corpse is largely up to the GM as to how brutal a death may have occured; though it is assumed a creature that simply bled to death or failed to stabilize and died from it would be mostly intact, while it is assumed the further beyond the creature’s death threshold a single attack was the more damaged the creature’s body would be. Mechanically some forms of resurrection or animating undead care about the condition of the body; but may be important to players and GM for roleplaying purposes as well.

### Stabilizing

When a creature is a -1 or lower but not yet dead they are considered dying until they are stabilized. At the start of their turn they must make a DC 15 Endurance save to stabilize. The DC increases by the number of negative hit points they are currently at. A creature that is stable is no longer dying, and as such will not lose additional hit points each round, and does not need to make further Endurance saves to stabilize. If the creature fails this save they remain dying and lose 1 hit point as usual.

If a stable creature at negative hit points takes damage, they are no longer stable and begin dying again, requiring Endurance saves to become stable again on their turn.

Other creatures may attempt to assist the dying character and stabilize them with a Medic check (difficulty -10).

### Healing

After taking damage a creature may regain hit points through natural or magical healing. Creatures cannot regain hit points beyond their maximum hit point toal.

#### Natural Healing

After a long rest, a character recovers a number of hit points equal to the number of hit dice they possess plus their Endurance modifier. If a creature instead rests for an entire day and night they instead double the amount of hit points regained this way.

#### Magical Healing

Potions, Spells, and even some class features may allow for the restoration of hit points. These methods usually are quicker and more potent forms of healing, and as such are usually limited in their number of uses; usually through spell point, material, or monetary cost.

#### Healing Ability Damage

Ability damage, but not ability drain, returns naturally at a rate of 1 point per long rest, for each affected ability score. Similar to natural healing for hit points, resting for an entire day and night doubles the amount restored this way.

Ability Drain is not healed through this method and usually requires the application of restorative magics or abilities to restore a drained ability score.

### Temporary Hit Points

Some effects, such as the second wind ability martial classes are capable of using, grant temporary hit points. These hit points serve as a buffer against damage and any damage taken by the creature is subtracted from these temporary hit points first. Once a creature’s temporary hit points are depleted, any remaining damage in excess of these temporary hit points are applied to their current hit points as normal. Once temporary hit points are lost, they cannot be restored with healing like normal hit points.

Once the effect that granted the temporary hit points ends or is dispelled, temporary hit points granted by that effect go away. Temporary hit points, unless stated otherwise, do not stack with themselves if they are from the same source. Temporary hit points from different sources may stack, but should be tracked separately from each other especially if an effect ends before the others. A creature may decide which source of temporary hit points take damage first should they have multiple sources active at once.

### Endurance Adjustments

When an effect would increase or decrease their Endurance score, the creature will need to recalculate their maximum hit points from the adjustment.

For example a creature with 4 hit dice gaining having their Endurance boosted from 14 to 16 by an effect would gain 4 additional current and maximum hit points due to the 1 higher Endurance modifier they now possess.  The inverse of this is true as well when a creature with 4 hit dice having their Endurance reduce from 14 to 12 would suddenly lose 4 hit dice from their current and maximum hit points due to the 1 lower Endurance modifier they now possess.