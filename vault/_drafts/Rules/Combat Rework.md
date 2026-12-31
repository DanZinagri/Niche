---
share: false
---
The combat rework is now written into the live pages. This page is the review list: what changed, what I had to decide on my own, and what still needs work. It isn't published to the site, and the links below work on GitHub.

**It isn't ready to playtest yet.** Creatures now make one attack per turn against the same hit points and with the same weapon damage as before, so fights will be longer until damage and hit points are reviewed. A lone fighter from 1st to 10th level has tested fine in the prototype game.

# What Changed

| Page | What to Look At |
| ---- | --------------- |
| [Combat Statistics](../../Rules/Combat%20Rules/Combat%20Statistics.md) | Percentile checks, resolving an attack, Dodge, Parry, Block, critical hits, Damage Reduction, Armor Rating |
| [Actions In Combat](../../Rules/Combat%20Rules/Actions%20In%20Combat.md) | 4 AP and MP, Ends Movement, every action cost, Off-Hand Attack, Dash, Run |
| [Attacks](../../Rules/Combat%20Rules/Attacks.md) | Melee and ranged definitions, effective and maximum range, touch attacks |
| [Combat Modifiers](../../Rules/Combat%20Rules/Combat%20Modifiers.md) | Cover, concealment, higher ground, flanking |
| [Two-Weapon Fighting](../../Rules/Combat%20Rules/Two-Weapon%20Fighting.md) | Off-Hand Attack replaces the penalty table |
| [Speed and Movement](../../Rules/Combat%20Rules/Speed%20and%20Movement.md) | Movement costs in MP |
| [Saving Throws](../../Rules/Basic%20Rules/Saving%20Throws.md) | The defender rolls, and the save penalty table |
| [Skills](../../Skills/Skills.md) | Ranks each level, combat skills, save skills, maximum ranks |
| [Magic Statistics](../../Rules/Magic%20Rules/Magic%20Statistics.md) | Resolving spells, spell save penalty |
| [Armor and Shields](../../Items/Armor%20and%20Shields/Armor%20and%20Shields.md) | Armor Rating, Block, special features |
| [Weapons](../../Items/Weapons/Weapons.md) | Range, reloading, nonproficiency |
| [Character Creation](../../Character%20Creation/Character%20Creation.md) | Perks are gone, 4 feats at 1st level, skill ranks |
| [Drawbacks](../../Drawbacks/Drawbacks.md) | Optional, and no longer major or minor |
| [Fighter](../../Classes/Martial/Fighter/Fighter.md) | Signature Feat, Armed Expertise |
| [Sense Motive](../../Skills/Mental%20Skills/Sense%20Motive.md) | Lowers Dodge, in place of Perception |

New pages: [Melee](../../Skills/Physical%20Skills/Melee.md), [Ranged](../../Skills/Physical%20Skills/Ranged.md), [Spellcraft](../../Skills/Mental%20Skills/Spellcraft.md).

Smaller edits: Maneuvers, Mounted Combat, Damage Types, Initiative and Combat, Casting Spells, Casting Implements, Elemental Resistance, Bonus Types, Creature Size, Ability Scores, 16 status conditions, Ride, the armor and weapon creation rules, 14 suits of armor, 9 shields, and the ranges of 38 weapons.

From your last message: Total Defense is removed. Dash is 2 AP, and can't be used after an action that Ends Movement. Run is 4 AP. The Dash feat moved to [_drafts](../Feats/Dash.md), and I removed it from the prerequisites of Lightspeed Dash and the text of Wall Leaper.

# Needs Your Decision

Writing the full pages raised questions we hadn't discussed. I picked something for each so the pages read as complete rules. Items 1 to 5 matter most.

1. **Feint no longer triggers sneak attack.** Feint now halves the target's Dodge instead of making it Flat-Footed, and Flat-Footed now only removes Dodge. Sneak attack and other abilities that need a Flat-Footed target no longer work off a Feint, unless you want to allow it. Greater Feint also needs rewording. Feint now costs 2 AP, and Improved Feint lowers this to 1.
2. **Base Defense Bonus is gone.** It was half of Base Attack Bonus added to AC. Melee ranks now do that job for Parry, but nothing does it for Dodge. Defender now grants +5 to all defenses for every 8 ranks in Melee (every 4 with stamina), which may need a cap at high levels. Adamantine Fortress lets the fighter Dodge while Flat-Footed, or Block touch attacks if he is already immune to being Flat-Footed, which needs a shield. Only Armor Master still refers to Base Defense Bonus, and it waits for the class to be reworked. Defensive Mastery did nothing without it, so it moved to [_drafts](../Feats/Defensive%20Mastery.md).
3. **Armor Sacrifice is removed along with Armor Redirection**, as it needs armor hit points to be tracked. Both are used by Armor Master, some fighter and weapon master abilities, and three magic items, which now need something new.
4. **Run no longer has its drawbacks.** I dropped the straight line, the ban on difficult terrain, and being Flat-Footed, since it now works like Dash. The limit on rounds of continuous running is kept. As the MP is added to your normal movement, a creature with a speed of 30 feet can move 150 feet in a turn (120 feet in heavy armor).
5. **Losing 2 AP is now half of a turn** instead of two fifths. This affects Staggered, Nauseated, and Disabled, which I left at 2.

Attacks and defenses:

6. A bonus or penalty to a melee attack changes all of the target's defenses, including Block. Dodge and Parry Reduction still don't affect Block.
7. Situational and proficiency penalties became 5% per point (nonproficient -10, improvised -10, nonlethal -20). Size modifiers stay at 1% per point.
8. The automatic hit and miss rules for a natural 1 or 20 are gone, as is the critical hit for succeeding by 4 degrees.
9. Natural armor grants an Armor Rating of half its bonus, and doesn't stack with worn armor.
10. Precision damage ignores Armor Rating. It couldn't be redirected to armor before.
11. Firearms ignore half of the target's Armor Rating within half of their effective range, which is the same distance as before. (Decided) Crossbows have an Armor Penetration instead, at any range: 1 for light and 2 for heavy crossbows, and the Armor Rating can't go below 1. The 1 on hand crossbows, double crossbows, and both wrist launchers is my number.
12. Attacking a square with a splash weapon gains +20 in place of rolling against AC 5.

Saves:

13. Save penalties for things that aren't spells are my own numbers: class abilities use half the class level, creatures use half their hit dice, and an effect with a listed DC uses twice the amount above 10.
14. An implement's enhancement bonus is added to the save penalty of spells, as it added to save attacks before.
15. Execute's save has a penalty equal to the damage dealt.

Actions and gear:

16. Every cost we didn't discuss is 1 AP less than before, to a minimum of 1. This includes Ready, Execute, Stand-Up, Pick Up, Mount, casting most spells, concentrating, and the Dirty Trick, Grapple, and Reposition maneuvers. Reloading is 1 AP (was a move action), 2 AP (standard), or 4 AP (full-round).
17. Readied movement grants +10 to defenses and saves if it was triggered by an attack or spell.
18. Catching a thrown object no longer needs a roll from the catcher.
19. Deflecting, Double-Plated, Impact Absorbing, Nimble, Razored, Blocking, and Raise Shield were reworded for the new rules. Double-Plated now only affects the armor's hit points, so it's nearly worthless.

20. Only a helpless creature loses all of its defenses. Being unaware of an attack counts as Flat-Footed, so a surprised creature can still Parry and Block.

Saves as skills:

21. **Willpower (first named Mental) and Resilience are now skills**, and Physical is gone. They work like combat skills: ranks + three times the ability modifier (the + 5 if trained was dropped later). They gain ranks from normal skill ranks (items 76 and 77).
22. **Maneuvers are resisted with MSB.** They were the main use of Physical saves, and still roll a d20 while Dodge is a percentage, so Dodge couldn't replace them directly. MSB(Agi) lets a creature use Agility in place of Strength.
23. **Undead and constructs are immune to more.** They were immune to Resilience(End) but not Resilience(Psy). As there is only one Resilience now, they are immune to all of it.
24. Analytical Mind (Intelligence for Willpower) is new, and is now a skill feat. Force of Personality and Force of Spirit are gone (item 71).
25. Great Fortitude, Steel Mind, and Lightning Reflexes still give +2, which is now only 2%. I suggest +5.
26. Creatures and companions have one good save (ranks equal to Hit Dice) and one bad save (half).

Stances:

27. **Stances may need to be allowed after moving.** They can only be adopted at the beginning of your turn, so a creature that wins initiative has to pick one before it reaches anyone. The prototype game allows it any time before your first attack of the turn. The [stance rule](../../Feats/Stance%20Feats/List%20of%20Stance%20Feats.md) itself hasn't been changed.

Converting old saves in 80 notes:

28. **Area damage always allows a Dodge for half.** A few notes only dealt damage on a successful save attack, such as the Demonic bloodline's pillar. They now deal half damage on a successful Dodge, as the area rule says.
29. **Implosion uses Resilience**, as the target is already held and being crushed. Every other Physical save became a Dodge, or MSB against maneuvers.
30. **Breaking free of a spell** (Web, Grasping Vines, Frigid Blast) and crossing an Ice Slick were rolled against the save attack. They now have a DC of 10 + half the save penalty of the spell.
31. Abilities lost their own save attack formulas, so the power of the attacker no longer matters when a creature Dodges an area. Where an ability added an enhancement bonus, that bonus now counts as Dodge Reduction.
32. Haste, Slow, Magnify, Accelerate, Cold Blooded, Jockey, Alcohol, and Strangulating Web had their attack and AC modifiers converted at the same time, at 5% per point. Accelerate reaches +55 to Dodge at 20 BCB, which may be too much.
33. Mist Wall and Pressure Cutter list MSB(Str) in place of Physical(Str), and Sand Tear, Wall of Fire, Wall of Ice, and Searing Light list Dodge, but their text doesn't say what it's for. It didn't before either.

Rank cap of twice your level:

34. **The cap applies to every skill**, including Willpower, Resilience, and normal skills. Free ranks count towards it, so a martial character can buy 1 more rank of Melee each level. Casting levels count half as much for Melee and Ranged, as before, and martial levels count half as much for Spellcraft.
35. **Extra Melee ranks only help against Parry.** They do nothing against Dodge, so a creature that only Dodges is as hard to hit as before. Sense Motive does that job (item 39).
36. **Everything that scales with ranks arrives sooner** for a character that keeps Melee at the cap: Power Stance's first increase comes at 4th level instead of 8th. MSB is half your ranks, so it grows twice as fast too. The same goes for Spellcraft and save penalties.
37. The 17 feats that needed 1 rank now need 2. A fighter has to buy a rank at 1st level to take one. A character with only casting levels can't until 2nd level.
38. Creatures don't buy ranks, so theirs haven't changed. The Math section below still assumes 1 rank each level.

Sense Motive and Feint:

39. **Half of your Sense Motive skill bonus counts as Dodge Reduction** (it was Perception at first) on melee, ranged, and spell attacks. Half is my number. All of it would take over 80% off Dodge at 40th level with maximum ranks, leaving no one able to Dodge. Half takes off about 45%, which is still a lot.
40. **It doesn't apply to area effects**, as nobody is aiming at the target. Bonuses for certain checks, such as noticing hidden creatures, don't count either.
41. **Feint only halves Dodge**, no longer Parry or Block. There is no second skill that lowers Dodge in melee, as Feint only works in melee and does that job.
42. Anything that raises Sense Motive is now also an accuracy bonus, such as Lie Detector. Sense Motive also resists Feint, so one skill both helps you hit and protects your Dodge. This matters a lot for creatures: in the prototype, a two-weapon fighter wins 58% of runs if wolves have no ranks in it, and 22% if they gain one each Hit Die. Fighters in heavy armor barely notice. The Math section below assumes no Sense Motive.

Converting the remaining save attacks (110 notes):

43. **Degrees come up more often than before, and probably need changing.** A degree is 10 points on a d100, but was 5 on opposed d20 rolls. At even odds, a target now fails by two degrees about 33% of the time, up from 14%. That matters for Death Shot (instant death), Blinding Light (permanent blindness), and Grand Domination (permanent control at four degrees, which was impossible at even odds and is now 13%). A degree of 20 points would give 33% / 13% / 0% for one, two, and four degrees, against 30% / 14% / 0% before. The [Degrees of Success and Failure](../../Rules/Basic%20Rules/Degrees%20of%20Success%20and%20Failure.md) page still describes opposed rolls.
44. **Save penalties of abilities** are written out where the ability had its own formula: three times the same ability modifier + half the level, SPB, MPB, or Hit Dice it used. Base Attack Bonus became half the class level.
45. **Bonuses to save attacks became 5% per point** if they only apply to some spells, targets, or a limited time (Focused Spell, Connected to Nature, Solid Light, Angelic). Enhancement bonuses stay at 1% per point.
46. **Eldritch Parry** uses Melee against the spell's save penalty, at -15 in place of -3. Mighty Magic adds one and a half times the modifier, as modifiers now count three times.
47. **Stunning Fist and Suplex** used MSB for their save attack. They now use three times Strength + half your ranks in Melee.
48. **Fear of Failure** made a natural 2 fail, which percentile checks don't have. It's now -5 to attacks, defenses, saves, and save penalties, which is the same chance.
49. **Stasis** stops an attack in progress with 50 + save penalty - the attacker's combat skill bonus, and stops a spell with an opposed SPB check.
50. Items, poisons, diseases, drugs, and hazards that list a **DC** keep it. The save penalty is twice the amount above 10.
51. **Bloodied Sight** (Weapon Master) allows a second Dodge, as it was a Physical save. **Telekinetic Lift** uses Resilience, like Implosion.
52. Bonuses to a creature's own saves, such as +4 against fear, are still the old size (see item 25). They're worth a fifth of what they were.

Perks became feats (all decided):

53. (Decided) **Characters gain 2 bonus feats at 1st level** in place of 1 major perk and 2 minor perks. This is the rate the Extra Perk feat used: 1 major perk or 2 minor perks for a feat. Creatures start with 4 feats in place of 2 feats and the same perks. (Later lowered for characters, see item 78.)
54. **Where each perk went:**
    - Combat: Weapon Finesse, Agile Strike, Combat Reflexes, Guided Hand, Hulking Hurler.
    - Martial: Canny Defense, Insightful Dodge, Steel Body, Supernatural Fortification, Mental Alacrity, Agile Maneuvers, Martial Focus, Efficient Packer, Undaunted.
    - General: Perceptive Precognition.
    - Skill: the other 15.
55. **Removed**: Additional Feat, Additional Perks, Extra Perk, Wisdom of the Ages (skill points already use your best mental score), and the Armor Master and Weaponmaster perks (the proficiency feats cover them). They're in [_drafts](../Perks/Perks.md).
56. **Only one unarmored defense feat works at a time** (Canny Defense, Insightful Dodge, Steel Body, Supernatural Fortification). They could all be taken as feats, and would add up to more Dodge than the cap.
57. **Drawbacks** are kept, see item 79.
58. Feats that change the ability of skills of your choice can't pick combat skills. Otherwise Wisdom in the Flesh could do more than Weapon Finesse.

Base Attack Bonus and attack rolls (all decided except 64):

59. **Signature Feat** counts your ranks as 5 higher, and 10 higher from 10th level. The second increase is my number, as it also matched the first before. It only works on feats that depend on Melee or Ranged ranks. Armed Expertise is +2 ranks for each +1 it gave.
60. **Weapon Finesse** changes the ability used for the Melee skill, so it affects your own Parry and the Parry of those you attack. Guided Hand and Hulking Hurler work the same way.
61. **Sorcerer bloodlines** list free Melee and Ranged ranks in place of Base Attack Bonus: one each level for Demonic, one every 2 levels for Angelic, Draconic, and Phoenix, and none for Shoggoth. Creatures gain three quarters of their Hit Dice, and companions all of them.
62. **"At your highest base attack bonus"** is now simply an attack. A further -5 became -25.
63. **Temporary bonuses to attack rolls became 5% per point.** This includes Rage (+5 attacks, -10 defenses), Aim, Rogue's Insight, and Frenzy (+20). Rage and Rogue's Insight improve by another 5 at a time, so check them at high levels. Weapon Training and enhancement bonuses stay at 1%.
64. **A natural 1 on an attack** (poisoning yourself, breaking wooden weapons) is now a roll of 96 or higher to hit, or a defense roll of 5 or lower. **Review again later**, as these effects may not suit the new rolls. Used by [Poisons](../../Items/Poisons/Poisons.md), alchemical cartridges in [Weapons](../../Items/Weapons/Weapons.md), [Plant Realm](../../Classes/Magic/Druid/Druidic%20Realms/Plant%20Realm/Plant%20Realm.md), and [Grim Knight](../../Classes/Hybrid/Grim%20Knight/Grim%20Knight.md).
65. **Rolling an attack twice** in melee means the target rolls its defenses twice. The rule is new, in [Combat Statistics](../../Rules/Combat%20Rules/Combat%20Statistics.md).
66. **The Parry feat** lets you spend a Reaction to roll Parry again. This only stands in until you decide what it should do.
67. **Orc Weapon Expertise** gave +2 to confirm critical hits, which no longer happens. It's now 2 extra damage on a critical hit.

Willpower and Resilience:

68. (Decided) **Mental is renamed Willpower and uses Psyche** in place of Focus. Focus keeps reactions, Perception, Sense Motive, and Medic. The Mental keyword on spells and the mental skill category keep their names.
69. (Decided) **Tenacity is merged into Resilience.** Holding your breath, running, starving, and stabilizing are now in [Resilience](../../Skills/Physical%20Skills/Resilience.md).
70. **Tenacity checks became Resilience saves with the same DCs**, using the rule for effects that list a DC (item 13).
    - Negative hit points now raise the DC to stabilize, which is 2% for each in place of 5%.
    - A save can't succeed more than 75% of the time, so a tough creature can still fail these.
    - Bonuses to Tenacity kept their numbers but now apply to every Resilience save (Barbarian, Favored Terrain, Work Animal). Toughness's +4 is worth less, see item 52.
    - The Extra Effort stamina ability adds to skill checks, so it no longer helps with these.
71. **Force of Personality is removed**, as Willpower already uses Psyche. It's in [_drafts](../Feats/Force%20of%20Personality.md). I didn't add a feat to use Focus instead. (Decided) [Force of Spirit](../Feats/Force%20of%20Spirit.md) is removed too, as Psyche would have covered both saves for one feat. Only Endurance can be used for Resilience now.

Ranged damage:

72. (Decided) **Bows add half of the Strength modifier to damage, at most +5**, as they also add Agility (item 73). It was all of it, at most +4. Composite bows and warbows still add 1.5 times what other bows do, now at most +7 (decided for now). Other options may raise the maximum later.
73. (Decided) **All ranged weapons add Agility to damage**: bows, crossbows, firearms, slings, and thrown weapons. Spells don't.
74. (Decided) **Thrown weapons add half of the Strength modifier**, with no maximum, on top of Agility.
75. **Details I filled in for items 73 and 74:** Splash weapons still add neither. Agility isn't multiplied for two hands. Throwing with two hands still adds half Strength, and a Strength penalty applies in full. Slings have the Throwing keyword, so they add half Strength too. Offensive Summon uses Psyche in place of Strength, so it adds half of Psyche.

Skill ranks and starting feats:

76. (Decided) **Skill ranks each level are 1 + the highest modifier**, for physical and mental ranks alike, with a minimum of 2.
77. (Decided) **The free save rank is removed.** Willpower and Resilience are only raised with normal skill ranks. The free ranks of combat skills are unchanged, and so are the good and bad saves of creatures and companions.
78. (Decided) **Characters gain 4 feats at 1st level**: 1 racial, 1 skill, and 2 of any type. It was 5. Later feats of any type are still gained at every odd level, so they count one higher in the advancement table.
79. (Decided) **Drawbacks are optional and no longer major or minor.** They don't cost a feat. The limit of one, unless the GM allows more, is my number. Three may need another look, as their benefit is much smaller than their downside: Fear of Failure, Mute, and Old Wound.
80. **Not changed, to check:** Creatures still start with 4 feats, now as many as a character. Companions still gain 2 + Intelligence modifier skill ranks per Hit Die, which is the old formula.

Armor:

81. (Decided) **Armor grants an Armor Rating and no base Damage Reduction.** Shields keep theirs, as the passive benefit on top of Block.
82. (Decided) **How Armor Rating and Damage Reduction work together:**
    - Damage Reduction always applies first.
    - The full 10s are counted from the original hit, before Damage Reduction, so Damage Reduction can never make a hit worse.
    - A hit of less than 10 is reduced by the whole Armor Rating once, to a minimum of 1. This makes armor much stronger against small hits. If some classes struggle with it, the fix is more damage or Armor Penetration.
    - The enhancement bonus of armor grants the same amount of Damage Reduction (it was 1 for every 2 points), so every point matters.
83. (Decided) **The Strength Rating of a shield adds to the armor's.** The wiki already said so. The prototype game only used the higher one.

84. **Creatures have a natural Armor Rating.** You asked for wolves to have 1 or 2, and dragons more. All of the numbers are mine:
    - 0 to 3 from the hide, +1 for each size above Medium, plus half of the natural armor bonus as before, to a maximum of 6. The table is in Creating Creatures.
    - A wolf has 1 at 1 Hit Die, 2 from 3 Hit Dice, and 3 from 9. It had 0, 1, and 2.
    - Players only get the half of a natural armor bonus, as before. It doesn't add to worn armor, only the higher of the two counts (decided).
    - Sunder only lowers the natural armor bonus, so it does nothing to the part from the hide. To check.
    - Plant Form with Barkskin twice reached 6 at 10 BCB, better than full plate. Plant Form now gains +1 per 10 BCB (it was 5), and Barkskin no longer grows and stops at a total of +8, so together they give an Armor Rating of 4 (my numbers).

# Still Uses the Old Rules

The [list of notes to convert](Combat%20Rework%20-%20Notes%20to%20Convert.md) links to each one. These need a decision rather than a simple conversion:

- **Feats about extra attacks**: Improved and Greater Two-Weapon Fighting, Multiattack, Cleave, and similar. Two-Weapon Fighting itself is done.
- **The Parry feat**, now that everyone can Parry.
- **Charge**: The action is gone, but the Brace weapon feature, Overrun, and a number of feats and class features still use it.
- **Total Defense**: Used by the Defensive Stance feats, Arcane Knight, and the Muddled condition.
- **The Run feat**, which still says you move five times your speed.
- **Lightspeed Dash**, which still mentions running and charging.
- **Static Defenses**, a variant rule based on taking 10 on defense rolls. It doesn't work with percentile checks.
- **Maneuvers** still use a d20.

Until a note is converted, read it using the table below.

| Existing Text                                           | Read As                                       |
| ------------------------------------------------------- | --------------------------------------------- |
| Prerequisite: Base Attack Bonus                         | Twice that many ranks in Melee or Ranged      |
| An effect that scales with Base Attack Bonus            | Half your ranks in the combat skill used      |
| A lasting +1 to attack rolls (enhancement, training, size) | 1%                                         |
| A temporary +1 to attack rolls                          | 5%                                            |
| A temporary +1 to AC                                    | +5 to all defenses                            |
| Range increment                                         | Effective range 2 increments, maximum range 4 |
| DR 5/slashing                                           | DR 5 (physical, except slashing)              |
| DR 5/-                                                  | DR 5 (physical)                               |
| Resist 3 Fire                                           | DR 15 (fire)                                  |
| Spell or class ability costing AP                       | 1 AP less, minimum 1                          |

# Older Problems I Noticed

I left these alone, as they were there before the rework.

- [Longsword](../../Items/Weapons/Melee/Martial/One-Handed/Longsword.md) has a shield bonus of 3 and a shield rating of 2, which look copied from the Heavy Shield.

# Open Questions

1. **How do damage and hit points change?** Next on the list, starting with damage. Ideas so far: Strength mattering more in melee, projectile weapons using Agility so crossbows are viable (done, items 72 to 75), and slower hit point growth that keeps the Hit Die important.
2. **Should Spellcraft be split in two**, one skill for spells that attack and one for spells that allow a save? I used one, as most casters use both kinds.
3. **What replaces the save bonus from Resist?** Resist 1 also gave +1 to saves. It's dropped for now.
4. **Which other weapons get Dodge or Parry Reduction?** (Decided for bows and crossbows) Crossbows have Dodge Reduction 10. Bows have Dodge Reduction 15, as they face a miss chance as well as Dodge. In the prototype this raises a human ranger from 27% to 59% of runs won. No other weapon lists any yet, including firearms.
5. **How many ranks does each class get?**
6. **What can the other skills do in a fight?** Early ideas: Acrobatics to leave a threatened space, Athletics for maneuvers, Medic for healing.
7. **Which defensive spells become self only?** Extra chances to avoid an attack multiply with Dodge and Parry. An Agility rogue stops 62% to 76% of melee attacks, and would stop 81% to 88% with a full Blur, so Blur should probably become Personal. Decoy already is.

# The Math

This is calculated from the rules, not playtested. It assumes same-level opponents with matching magic items, and no feats, class features, or defensive magic.

## Chance to Stop a Melee Attack

| Defender                       | 1st | 5th | 10th | 20th | 30th | 40th |
| ------------------------------ | --- | --- | ---- | ---- | ---- | ---- |
| Full plate, two-handed weapon  | 43% | 42% | 43%  | 43%  | 43%  | 44%  |
| Full plate, heavy shield       | 54% | 54% | 56%  | 57%  | 59%  | 61%  |
| Agility rogue, Dodge only      | 45% | 47% | 49%  | 55%  | 59%  | 65%  |
| Agility rogue, Dodge and Parry | 62% | 63% | 64%  | 69%  | 71%  | 76%  |
| Wizard, Dodge only             | 36% | 35% | 34%  | 31%  | 29%  | 26%  |

## Chance to Save

| Target                                   |        | 1st | 5th | 10th | 20th | 30th | 40th |
| ---------------------------------------- | ------ | --- | --- | ---- | ---- | ---- | ---- |
| One rank each level, best ability        | Before | 62% | 66% | 70%  | 81%  | 86%  | 93%  |
|                                          | Now    | 56% | 58% | 60%  | 65%  | 70%  | 75%  |
| One rank every 2 levels, no ability      | Before | 34% | 26% | 20%  | 9%   | 4%   | 0%   |
|                                          | Now    | 41% | 38% | 34%  | 25%  | 19%  | 10%  |
| No ranks, no ability                     | Now    | 35% | 30% | 24%  | 10%  | 0%   | 0%   |
