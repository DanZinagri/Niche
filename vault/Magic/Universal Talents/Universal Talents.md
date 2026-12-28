---
share: true
title: Universal Talents
---
Below is a list of universal talents. Universal talents are unique in that they allow for the modification of spells without being tied to a single specific spell, or in the case of affinity talents work as a baseline to meet the prerequisites of other spells.

While Affinity talents are also universal talents they are listed separately for ease of viewing; but affinity talents can be of several sub-categories, such as Meta talents

## Affinity Talents

Affinity talents are a unique type of talent in that they serve multiple purposes. They work as a baseline for many spell qualifications, unlocking various spells when they’re picked up, usually at least one is granted by a class at first level. They assist spells with the elemental _Keyword'_: to define the damage type of the spell. A number also functions as a spell granting some minor ability.

All affinity talents have an Essence or Anima version which represent opposing forces of that element. A creature must select once the talent is acquired, though some classes may also define if you obtain the Essence or Anima effect as well. Gaining an affinity talent a second time does not grant the opposite effect and instead feats or other effects must be taken to gain the opposite side of their affinity talents.

```dataview
Table without ID "[" + file.name + "](/Magic/Universal Talents/Affinity Talents/" + file.name + ")"  AS "Affinity", essence AS "Essence", essence_damage AS "Essence Damage Type", anima AS "Anima", anima_damage AS "Anima Dmage Type"
FROM #affinity_talent 
Sort Type ascending, file.name ascending
```

## Alter Talents

Similar to form talents, alter talents can be used in polymorphing. The major difference is alter talents are simply a collection of traits and do not replace the creature’s base form but simply add to it, as such they are commonly used with transformation or alter self for generalized changes such as becoming larger or smaller.

```dataview
Table without ID "[" + file.name + "](/Magic/Universal Talents/Alter Talents/" + file.name + ")"  AS "Name", prerequisite AS "Prerequisite"
FROM #Magic-Talent AND #Alter-Talents  
Sort Type ascending, file.name ascending
```

## Form Talents

These talents list a number of forms that polymorph (or similar) spells can use. A form talent lists various pieces of information about the type of creature mimicked; such as limbs, speed, and traits. Features such as speech indicate if you can speak your normal languages (without additional magical assistance) in this form, as well as hands to indicate the ability to manipulate objects as a normal humanoid character. If a form or alter talent grants the same trait (such as Darkvision 60 feet) it does not stack and still cannot be applied more than once.

```dataview
Table without ID "[" + file.name + "](/Magic/Universal Talents/Form Talents/" + file.name + ")"  AS "Name", prerequisite AS "Prerequisite"
FROM #Magic-Talent AND #Form-Talents  
Sort Type ascending, file.name ascending
```

## Meta Talents

Meta talents is the overall term used to describe talents that can apply to almost all, if not all, spells. These tend to be common talents that exist to be taken to make a caster overall more versatile. A character must know at least one spell before they can select a meta universal talent.

```dataview
Table without ID "[" + file.name + "](/Magic/Universal Talents/Meta/" + file.name + ")"  AS "Name", prerequisite AS "Prerequisite"
FROM #Magic-Talent AND #Meta-Talent  
Sort Type ascending, file.name ascending
```
## Shape Talents

Some spells may have shape talents applied to them, causing them to target an area rather than a single creature. These may only be applied to spells with the Shaped keyword. This uses the same saving throw as the spell does already. If the spell has no saving throw and deals damage the spell gains a Physical(Agi) save attack causing creatures within the area to take half damage on a failed save attack.

```dataview
Table without ID  file.name AS "Name", benefit AS "Ranmge", special AS "Special", prerequisite AS "Prerequisite"
FROM #Magic-Talent AND #Shape-Talent
Sort Type ascending, file.name ascending
```