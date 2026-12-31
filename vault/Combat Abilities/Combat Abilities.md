---
share: true
title: Combat Abilities
---
A combat ability is an action a character has learned to perform in combat, much as a caster learns spells. Talents can then be learned to modify how a combat ability works.

## Using Combat Abilities

Each combat ability lists its cost, whether it uses one of the character's attacks for the turn, and its effect.

- As with other actions, a combat ability can only be used once each turn.
- A combat ability that makes an attack Ends Movement.
- A combat ability that uses an attack cannot be used if that attack has already been used this turn. See [[Rules/Combat Rules/Actions In Combat#Attacks Each Turn|Attacks Each Turn]].
- A combat ability is not a Focused Attack for the purpose of effects that modify the Focused Attack action, unless it specifies otherwise.
- A character with a mystic pool and no stamina may spend a point from their mystic pool in place of each stamina a combat ability or its talents would cost.
- A creature with neither may use a combat ability that costs stamina once per fight, without paying the stamina.

## Talents

There are two types of talents for combat abilities:

- **Ability talents** modify a single combat ability, and are listed on that ability's page. A character must know the ability to learn them.
- **General talents** can modify any combat ability that makes an attack, or a Focused Attack. If the ability makes more than one attack, the talent applies to one of those attacks, chosen before it is made, unless the talent specifies otherwise.

A character chooses which of their talents to apply each time they use the combat ability, and must pay the cost of every talent applied in addition to the cost of the ability.

## Learning Combat Abilities

Combat abilities and their talents are learned permanently using combat talents. Each combat talent gained can be used to learn a single combat ability or a single talent, as long as the character meets its prerequisites. These are separate from class talents.

| Class Type | Combat Talents Gained                                          |
| ---------- | -------------------------------------------------------------- |
| Martial    | One at 1st level, and one at every even level                  |
| Hybrid     | One at 1st level, and one at 5th level and every 4 levels thereafter |
| Magic      | None                                                           |
| Creature   | As Martial if the class grants stamina, otherwise none          |

The combat talent at 1st level is only gained if this is the character's first level in a martial or hybrid class.

A character may gain additional combat talents from the Extra Combat Talent feat, and some classes grant them through their features.

## List of Combat Abilities

```dataview
Table without ID "[" + file.name + "](/Combat Abilities/" + file.name + ")" AS "Name", cost AS "Cost", uses AS "Uses", prerequisite AS "Prerequisite"
FROM #Combat-Ability
SORT file.name ASC
```

## List of General Talents

```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", cost AS "Cost", benefit AS "Benefit", special AS "Special"
FROM #General-Ability-Talents
SORT file.name ASC
```
