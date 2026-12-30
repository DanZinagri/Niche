---
share: true
title: Armor and Shields
---
# Armor
## Simple Armor
### Light Armor
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", cost AS "Cost", damage_reduction AS "Damage Reduction", armor_rating AS "Armor Rating", strength_rating AS "Strength Rating", weight AS "Weight", special AS "Special",keywords AS "Keywords"
FROM #Armor AND #Simple-Armor AND #Light
Sort file.name ascending
```
### Heavy Armor
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", cost AS "Cost", damage_reduction AS "Damage Reduction", armor_rating AS "Armor Rating", strength_rating AS "Strength Rating", weight AS "Weight", special AS "Special",keywords AS "Keywords"
FROM #Armor AND #Simple-Armor AND #Heavy
Sort file.name ascending
```
## Martial Armor
### Light Armor
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", cost AS "Cost", damage_reduction AS "Damage Reduction", armor_rating AS "Armor Rating", strength_rating AS "Strength Rating", weight AS "Weight", special AS "Special",keywords AS "Keywords"
FROM #Armor AND #Martial-Armor AND #Light
Sort file.name ascending
```
### Heavy Armor
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", cost AS "Cost", damage_reduction AS "Damage Reduction", armor_rating AS "Armor Rating", strength_rating AS "Strength Rating", weight AS "Weight", special AS "Special",keywords AS "Keywords"
FROM #Armor AND #Martial-Armor AND #Heavy
Sort file.name ascending
```
## Exotic Armor

### Light Armor
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", cost AS "Cost", damage_reduction AS "Damage Reduction", armor_rating AS "Armor Rating", strength_rating AS "Strength Rating", weight AS "Weight", special AS "Special",keywords AS "Keywords"
FROM #Armor AND #Exotic-Armor AND #Light
Sort file.name ascending
```
### Heavy Armor
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", cost AS "Cost", damage_reduction AS "Damage Reduction", armor_rating AS "Armor Rating", strength_rating AS "Strength Rating", weight AS "Weight", special AS "Special",keywords AS "Keywords"
FROM #Armor AND #Exotic-Armor AND #Heavy
Sort file.name ascending
```
# Shields
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", block AS "Block", damage_reduction AS "Damage Reduction", strength_rating AS "Strength Rating", proficiency AS "Proficiency"
FROM #Weapons AND #Shield
Sort block ascending, file.name ascending
```

# Armor Rules

For most, armor is the simplest way to protect oneself in a world of rampant threats and dangers. Many characters can wear only the simplest of armors, and only some can use shields. To wear heavier armor effectively, a character can select the Armor Proficiency feats, but most classes are automatically proficient with the armors that work best for them. Armor comes in two weight classes and three proficiency categories. The weight classes are Light and Heavy, which are outlined in the Armor Keywords section. Proficiencies work similar to armor with simple, martial, and exotic variants of armor; with simple being the most commonly accessible to classes and exotic usually requiring a character to choose to gain proficiency on their own.

## Donning Armor

To don, or equip, oneself with armor the creature wearing the armor must spend the time required to properly equip themselves. Some exceptions may exist such as the Armored coat which are designed to be able to be quickly donned instead of the usual methods. It is usually assumed a full set of armor is boots, bracers, some sort of chest armor, and possibly a helmet, each with their own set of buckles, straps, and other such things to keep the armor securely in place.

Light Armor requires 1 minute to properly equip, though can be hastily donned in 5 rounds.
Heavy Armor requires 8 minutes to properly equip; or 4 minutes to don hastily. Donning armor assumes the character spends at least 3 AP each round on donning the armor; allowing them 1 AP to use on other tasks each round as to continue to don the armor.

Hastily donned armor has an Armor Rating 1 lower than normal (minimum 0).

A creature may receive help from another creature to further hasten the process, reducing the hastily-donned time by half. The assisting creature must spend 3 AP each round to assist. Only two creatures can assist in donning armor, this includes the wearer of the armor if they are assisting, two creatures other than the wearer can assist donning the armor if the wearer takes no actions for the duration of the creatures assisting donning their armor for them.

Removing armor requires the amount of time to hastily don the armor to remove.

## Cost

The cost in gold pieces of the armor for Small or Medium humanoid/monstrous humanoid creatures. Half the cost for each size below small, and double the cost for each size above medium.  This value is the pre-masterwork cost and does not multiply the masterwork or enhancing costs.

## Barding

When making armor for a creature that is not a humanoid or monstrous humanoid, such as a beast like a horse, the armor must be made as barding for that type of creature. Doing so adds a 25% increase in the price of the armor; this is in addition to any price adjustments that occurred for armor made for a creature above medium size.

## Damage Reduction and Armor Rating

Each type of armor grants an Armor Rating, and most also grant Damage Reduction against physical damage. After subtracting damage reduction, the remaining physical damage of an attack is reduced by the Armor Rating for every full 10 points of damage, to a minimum of 1 damage. See [[Combat Statistics]] for more information.

The damage reduction granted by armor stacks with all other damage reduction, and increases by 1 for every 2 points of the armor’s enhancement bonus. The Armor Rating of a suit of armor doesn’t stack with other effects or items that grant an Armor Rating.

Touch attacks and elemental damage ignore the Damage Reduction and Armor Rating of armor and shields.

Nonproficient with Armor Worn: A character who wears armor with which he is not proficient double’s the armor strength rating requirement. If the armor has a strength rating of 0 or lower it instead becomes 1. In addition the armor’s Armor Rating is treated as 1 lower (minimum 0).

Sleeping in Armor: A character who sleeps in heavy armor is automatically fatigued the next day. Sleeping in light armor does not cause fatigue.

## Armor Health

Armor has hit points like any other object, but does not lose hit points from attacks made against its wearer. The hit points of armor are only used when the armor itself is attacked, such as with the Sunder maneuver.

Armor Hardness:

|Keyword|Hardness|
|---|---|
|Light|4|
|Heavy|8|

Increase the hardness of the armor by 2 per +1 enhancement bonus it possesses.

Armor has a number of hit points equal to 12x its Armor Rating. For each +1 enhancement bonus the armor possesses it gains 8 + twice its Armor Rating as additional hit points.

Armor that has taken damage in excess of half their total hit points gain the broken condition, meaning they are less effective at their designated task. The broken condition reduces the Damage Reduction and Armor Rating granted by the armor to half, rounded down.

## Armor Keywords

Light: Armor with the light keyword applies to armor that does not limit the wearer’s ability to Dodge. Light armor tends to have lower damage reduction, Armor Rating, and strength rating than heavy armor.

Heavy: Armor with the heavy keyword applies to armor that is difficult to move quickly in. The wearer halves its chance to Dodge, after all other modifiers.

Natural: Natural material is armor made from hide, leather, or some other material that is not metal (such as cloth or bone). This keyword is important for a number of reasons.

Metal: Metal armor is armor made from Iron, Steel or some other material that is metal. This keyword is important for a number of reasons.

## Strength Rating

The armor’s strength rating is the representation of how much strength the wearer needs to move efficiently in the armor. This means stronger characters will gain more benefit from a higher strength rating armor while a lower strength character will favor lighter armors as penalties for wearing the heavier armor may be too great to be worth it.

If your strength modifier is equal to or above the strength rating of the armor you wear the armor without penalty. If your strength modifier is below the strong rating of the armor you take the following penalties:

- For each point your strength modifier is below the strength rating of the armor you take a 5 foot penalty to your movement speed, to a minimum of 5 feet.
- For each point your strength modifier is below the strength rating of the armor you take a -5 penalty to attacks and a -1 penalty to MSB rolls and Physical saves made while wearing the armor.
- For each point your strength modifier is below the strength rating of the armor you take a -1 penalty to strength or agility based skill checks.

## Spellcasting and Armor

Armor interferes with the gestures that a spellcaster must make to cast a spell. Normally spellcasters are unable to cast in armor and automatically fail to cast any spell while wearing armor. Some feats and abilities exist that allow casters to bypass this restriction.

## Weight

This column gives the weight of the armor sized for a Medium wearer. Armor fitted for Small characters weighs half as much, and armor for Large characters weighs twice as much.

## Special Armor Features

|**Name**|**Effect**|
|---|---|
|Deflecting|Whenever the wearer avoids an attack from a piercing or slashing melee weapon with a Dodge or Parry by less than 1 degree of success, the wearer gains a +5 circumstance bonus on his next melee attack against that opponent. This attack must be made in the next round or the bonus is lost.|
|Double-Plated|The armor’s Armor Rating is treated as 1 higher for the purposes of determining the amount of hit points it possesses.|
|Impact Absorbing|Treats any fall as 10 feet shorter per point of Armor Rating for the purpose of calculating fall damage.|
|Locking Joints|Provides a +4 bonus to saves against reposition attempts when not flat-footed, but the wearer takes a -1 penalty on all agility based skill checks.|
|Nimble|The wearer may apply a number of points of the armor’s Armor Rating against touch attacks (to a maximum of 1 point per 8 ranks in Melee or Ranged the wearer possesses, whichever is higher).|
|Quick Don|You can don and remove the armor as a 1 AP action.|
|Razored|Whenever the wearer avoids an unarmed strike, natural weapon, or unarmed touch attack with a Dodge or Parry by less than 1 degree of success, the attacker takes 1d4 piercing damage plus the armor’s enhancement bonus. This damage applies to any creature grappling or being grappled by the wearer once per round when a grapple is successfully started or maintained, or whenever the wearer succeeds at a reposition maneuver.|
|Slumbering|The wearer may sleep in heavy armor without penalty; but the wearer takes a -1 penalty on all saves against hot weather, and all Athletics checks to swim while wearing the armor.|
|Strong|The armor grants a +2 bonus to saves against sunder attempts against the armor.|
|Vital-Guard|The wearer reduces the damage from critical strikes against them by an amount equal to the critical multiplier of the weapon that struck them (to a minimum of 1 damage).|
|Weather Ready|The armor counts as hot weather or a cold weather outfit.|

## Shield Rules
For most, shields can be an additional way to protect oneself beyond the armor that they wear. Shields are simpler than armor coming in a baseline of 4 variants of Buckler, Light, Heavy, and Tower shields. Light and Heavy shields may be made of either metal or wood but outside of weight and hardness have no direct impact on other statistics for the shield. Proficiencies for shields are defined through weapons, as such bucklers fall into simple, light and heavy shields are martial, and tower shields are considered exotic. As such proficiency, damage, cost, and other factors are listed in the weapon section, while the Block, Damage Reduction, Strength Rating, and other special notes are listed in the shield table.

### Cost/Weight

The cost and weight for shields are listed in the weapon page as while a defensive item many of their features are defined on their weapon listing, in addition to other features.

### Block

Each type of shield lists a Block, which is the wielder’s chance to avoid an attack with the shield after failing to Dodge or Parry it. The enhancement bonus of the shield is added to its Block. See [[Combat Statistics]] for more information.

Most shields also grant Damage Reduction against physical damage while wielded, which stacks with all other damage reduction. If a creature is wielding more than one shield, it only uses the Block and Damage Reduction of one of them.

Non-proficient with a Shield: A character who uses a shield with which he is not proficient double’s the shield's strength rating requirement. If the shield has a strength rating of 0 or lower it instead becomes 1. In addition the shield’s Block is treated as 5% lower. In addition any penalties associated with lacking proficiency in a weapon apply to a shield when attempting to use it to make shield bashes.

### Shield Health

Shields have hit points similar to armor, and do not lose hit points from blocking attacks; though it is important to be aware of the hit points of a shield for the purposes of sunder attempts made against it. A shield may be made of wood or metal, but a spiked shield is always considered to be made primarily of metal.

Shield Hardness and Health:

|Shield Type|Hardness|Hit Points|
|---|---|---|
|Buckler|10|5|
|Light|5|7|
|Heavy|6|15|
|Tower Shield|8|20|

Increase the hardness of the shield by 2 per +1 enhancement bonus it possesses.

Shields have hit points as per the chart above; and for each +1 enhancement bonus the shield possesses it gains 10 additional hit points.

Shields that have taken damage in excess of half their total hit points gain the broken condition, meaning they are less effective at their designated task. The broken condition reduces the Block and Damage Reduction granted by the shield to half, rounded down.

### Strength Rating

The shield’s strength rating is the representation of how much strength the wearer needs to fight efficiently. A shield’s strength rating when wielded is added to the strength rating of the armor they wear to determine required strength rating and penalties associated with it.

When wielding more than one shield you only add the highest strength rating values of any shields you are currently wielding.

### Spellcasting and Shields

Unlike armor not all shields interfere with spellcasting though it depends on each shield.

### Shields and Bashing

Shields are unique in which they serve two purposes. They are both a defensive and offensive item. A shield may be used as a weapon performing a shield bash, dealing damage as per the shield’s entry in the weapon table. A shield may be used as part of Two-Weapon Fighting. Any information relating to the weapon properties of a shield are listed. Spiked shields that are listed are simply variants of a shield that deal piercing damage instead of bludgeoning damage.

### Raise Shield(Reaction)

Shields have a unique reaction they may use while equipped. A creature wielding a shield may as a reaction raise their shield and add their shield’s Block to their chance to Dodge against an incoming area effect. This cannot be used in situations when you would be unable to use a reaction, and requires the wielder to be aware of the originating attacker for the attack or spell.