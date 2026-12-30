---
share: true
title: Skills
---
This page details the various skills of the Niche system.

```dataview
Table without ID "[[/" + file.folder +"/" + file.name + "]]" AS "Name", Attr AS "Ability", SkillTyp AS "Type"
FROM #Skills 
SORT SkillTyp ASC, file.name ASC
```
## Skills and Skill Ranks:

Skills represent various basic abilities a character possesses. As you gain hit dice, including your first, you gain new skill points to invest in your skills.

Skill ranks are broken up into two types, physical and mental. You gain a number of physical skill ranks equal to the highest of your Strength, Endurance, or Agility modifier; and a number of mental skill ranks equal to the highest of your Intelligence, Focus, or Psyche modifier. You gain a minimum 1 rank per level of both physical and mental even if you would have a 0 or lower in your modifiers. A character can then invest these skill ranks into a specific skill as long as the skill is from the proper category with physical skill ranks only being able to be spent on physical skills and mental skill ranks on mental skills. Ranks represent one’s training and experience in a skill. You can never have more ranks in a skill than twice your total number of Hit Dice.

### Combat Skills

[[Melee]], [[Ranged]], and [[Spellcraft]] are combat skills. They gain ranks as other skills do, but determine how well a creature attacks and defends rather than being used to make skill checks.

Combat skill bonus = ranks + three times the ability modifier + 5 if trained + other modifiers

| Skill      | Ability                  | Used For                                                                  |
| ---------- | ------------------------ | ------------------------------------------------------------------------- |
| Melee      | Strength                 | Parrying, and overcoming the Parry of others                              |
| Ranged     | Agility                  | Hitting with ranged attacks                                               |
| Spellcraft | Casting ability modifier | Hitting with spells that make a ranged attack, and overcoming saving throws |

An ability that allows a creature to use a different ability modifier on attacks with a weapon, such as the Weapon Finesse feat, applies to the combat skill when using that weapon.

#### Combat Skill Ranks

A creature gains free ranks in combat skills depending on the type of each class it takes levels in. These are in addition to its normal skill ranks.

| Class Type | Free Ranks Each Level                                               |
| ---------- | ------------------------------------------------------------------- |
| Martial    | 1 rank in Melee and 1 rank in Ranged                                |
| Hybrid     | 1 rank in Melee, Ranged, or Spellcraft, chosen when the level is gained |
| Casting    | 1 rank in Spellcraft                                                |
| Creature   | 3 ranks in Melee and 3 ranks in Ranged for every 4 levels (rounded down, minimum 1) |

A creature may also invest physical skill ranks into Melee and Ranged, and mental skill ranks into Spellcraft.

Rather than being limited by its total number of Hit Dice, a creature’s maximum ranks in a combat skill are limited by its class levels:

- Melee and Ranged: Twice its levels in martial and hybrid classes + its levels in casting classes.
- Spellcraft: Twice its levels in casting and hybrid classes + its levels in martial classes.

Free ranks count towards this maximum.

### Save Skills

[[Willpower]] and [[Resilience]] are save skills. They determine how well a creature resists effects that call for a saving throw rather than being used to make skill checks. Resilience also covers acts of raw endurance, such as holding your breath. See [[Saving Throws]] for more information.

Save skill bonus = ranks + three times the ability modifier + 5 if trained + other modifiers

| Skill      | Ability   | Used For          |
| ---------- | --------- | ----------------- |
| Willpower  | Psyche    | Willpower saves   |
| Resilience | Endurance | Resilience saves  |

At each level, including 1st, a creature gains 1 free rank in either Willpower or Resilience, chosen when the level is gained. This is in addition to its normal skill ranks. A creature may also invest mental skill ranks into Willpower, and physical skill ranks into Resilience. As with other skills, a creature can never have more ranks in a save skill than twice its total number of Hit Dice, including its free ranks.

A feat that changes the ability modifier of skills of your choice, such as Knowledge of Ages, cannot be used to select a save skill or a combat skill.

### Trained Vs Untrained

Once a rank has been put into a skill it is now considered a trained skill. If you have a rank in a skill you gain a training bonus of +2 to that skill as long as it has at least a single rank invested in it. Some skills require you to be trained to be used, or achieve beyond a basic value of 10 on their result.

### Skill Checks

When a character uses a skill they must roll to determine their success or degree of success. When making a skill check you roll 1d20 plus your skill ranks as well as the associated ability score modifier of that skill to the roll. If you are trained you add your +2 bonus to the skill as well as any other miscellaneous bonuses such as from skill feats.

Depending on the skill used success is measured in different ways, but as long as your skill check matches or exceeds the DC the skill check is considered a success.

If you would automatically pass a skill check (such as being able to pass the DC on a 1) and the degree by which you succeed would not matter, you may choose to simply not roll the skill check (GM Discretion) to expedite gameplay.

#### Taking 10

When not in immediate danger or distracted, such as being in combat, you may choose to take 10 on a skill check instead of rolling a d20. When taking 10 calculate your result as if you had rolled a 10. For many routine tasks, taking 10 makes them automatically successful.

#### Taking 20

When you have time, are not in danger or distracted, and the skill being attempted has no penalty to failure, you can take 20. Take 20 is similar to take 10, treating your roll as if you had rolled a 20 on the dice. Taking a 20 is representing averages of a character trying until they roll the maximum possible value over and over, as such doing such takes 20 times as long as it normally would (2 minutes if the skill would take 1 round normally).

Usually take 20s are used for disable device, escape artist, or perception checks.