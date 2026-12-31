---
share: true
tags:
  - Class
  - Fighter
PageType: Class
HitDie: d12
Type: Martial
title: Fighter
---
# Class Details:

Hit Die: `= this.HitDie`
Type: `= this.Type`

| Level | Special                                                  | Combat Talents |
| ----- | -------------------------------------------------------- | -------------- |
| 1st   | Martial Training, Stamina                                | 1              |
| 2nd   | Fighter Talents, Martial Training, Fighter's Flexibility | 2              |
| 3rd   | Armor Focus                                              | 2              |
| 4th   | Armed Expertise, Martial Training                        | 3              |
| 5th   | Weapon Training                                          | 3              |
| 6th   | Martial Training                                         | 4              |
| 7th   | Signature Feat                                           | 4              |
| 8th   | Martial Training, Fighter's Flexibility(2)               | 5              |
| 9th   | -                                                        | 5              |
| 10th  | Greater Stamina, Martial Training                        | 6              |

# Class Features

The following are class features of the fighter.
## Weapon and Armor Proficiency

A fighter is proficient with all simple weapons and armor. If this is the character’s first level in a class he gains proficiency in all martial weapons and armor.
## Skill Ranks

If this is the character’s first level in a class, a fighter gains 1 rank in Melee and 1 rank in Ranged. He gains 1 more rank in each whenever a fighter level brings his total levels in martial classes to 3, 6, 9, and so on. If either skill is already at its maximum, that rank goes into another physical skill instead.
## Stamina

At 1st level, a fighter gains access to a pool of <a href="/Rules/Combat%20Rules/Combat%20Statistics#stamina">stamina</a> points that allow him to perform feats of strength and agility. This pool contains a number of stamina points equal to his Endurance modifier plus his levels in martial classes (minimum 1). This pool replenishes once per day after a long rest.
## Combat Talents

A fighter gains a combat talent at 1st level and at every even level, each combat talent may be used to learn a new [[Combat Abilities/Combat Abilities|combat ability]] or a new talent for one the fighter qualifies for. The table lists the total gained from fighter levels. The combat talent at 1st level is only gained if this is the character’s first level in a martial or hybrid class.
## Martial Training

At 1st, 2nd, and at every even level thereafter, a fighter gains a bonus feat in addition to those gained from normal advancement. These bonus feats must be selected from those listed as Combat Feats or Martial feats. The fighter may instead gain a combat talent in place of any of these bonus feats, used to learn a [[Combat Abilities/Combat Abilities|combat ability]] or one of its talents.
## Fighter’s Flexibility

At 2nd level, a fighter may spend 1 stamina as a 2 AP action to gain the benefit of a single martial feat, combat feat, combat ability, or talent for a combat ability he qualifies for but does not possess for 1 minute. Additional uses of this ability replaces the feat with a different choice; while also refreshing the duration of the ability to the full minute again. If a feat has a use limitation, any uses of that combat feat while using this ability count toward that feat’s limit, even if that feat is lost and regained at a later point in the same day.

At 8th level, the fighter may use this ability to gain the benefit of multiple feats at the same time instead of one; the fighter may use one of the feats to meet a prerequisite of the second feat. At 12th level the AP cost of this ability is reduced by 1. At 15th level and every 5 levels thereafter the number of feats able to be gained by this feat improves by an additional 1. 

(Authors Note: While Fighter ends at 10th, some Advanced Classes may continue the progression of this feature.)
## Fighter Talent

At 2nd level the Fighter gains access to Fighter Talents when selecting class talents.

For a complete listing of fighter talents see [[List of Fighter Talents]]

## Armor Focus

At 3rd level, a fighter learns to focus in a style of armor to further draw upon the strengths and minimize the weaknesses of each. A fighter selects one of the following:

```dataview
Table without ID file.name AS "Name", description AS "Description" 
FROM #Fighter AND #Fighter-Armor-Focus 
SORT file.name ASC
```
## Armed Expertise

At 4th level, the fighter may treat his ranks in Melee and Ranged as 1 higher for the purposes of feats he may qualify for. This bonus increases by 1 at 14th level and every 10 levels thereafter.

In addition the Fighter gains Quick Draw (Martial) as a bonus feat if he did not already possess it. If the Fighter already would have Quick Draw he instead gains a different martial feat of he choice he would qualify for.
## Weapon Training

Starting at 5th level, a fighter selects one of the following keywords: Blade, Dueling, Hammer, Spear, Axe, Bow, Flail, Throwing, Trigger, Polearm, Monastic, Shield, or Sling.

Whenever he attacks with a weapon with this keyword, he gains a +5 bonus to attacks and a +1 bonus to damage rolls. Every four levels after 5th the bonus to attacks increases by 5, and the bonus to damage rolls increases by 1. The bonus to damage rolls is called his Weapon Training bonus when used by other abilities. Five times his Weapon Training bonus (maximum +30) also applies to MSB for maneuvers made with the weapon, as well as the fighter’s saves when defending against disarm and sunder attempts made against his weapons with this keyword.

At 10th level the fighter may select an additional weapon keyword to apply these bonuses to. Bonuses granted from multiple keywords on the same weapon do not stack.
## Signature Feat

At 7th level, a fighter may select a single feat or combat ability he possesses that has an effect dependent on his ranks in Melee or Ranged. He treats those ranks as 1 higher for the purposes of the effects of that feat. This does not increase his Melee or Ranged skill bonus, nor does it help him qualify for other feats. At 10th level the fighter increases this bonus by an additional 1 as well as may select an additional feat. Each time the fighter selects a new feat he may also choose a different feat in place of a feat he’s previously selected.
## Greater Stamina

At 10th level, the fighter gains improvements to the <a href="/Rules/Combat%20Rules/Combat%20Statistics#stamina">stamina</a> abilities available to those with a stamina pool.

- Second Wind: Once per day, when the fighter uses a second wind he may spend an additional stamina point to instead gain his Endurance modifier per 2 hit dice as direct healing, with healing over his maximum hit points being applied as Temporary hit points that last for 1 minute.
- Extra Effort: A number of times per day equal to the fighter's Intelligence modifier (minimum 1) he may apply this ability to an attack or the save penalty of an ability, adding five times the result; this must be done before the target rolls its defenses or saving throw.
- Marching Stamina:  You may use this ability a number of times per day equal to half your Endurance modifier (minimum 1) without spending stamina.
- Roll With It: If the new roll succeeds you reduce the incoming damage by half and convert the remainder into nonlethal.
- Unarmored Duelist: You may spend 1 stamina when using this ability to designate an additional number of targets with this ability equal to your Focus modifier (minimum 1).

