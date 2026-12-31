---
share: false
---
This is a draft for removing stance feats and turning feats that grant new combat actions into abilities with talents, the way casters have spells with talents. It isn't published to the site.

**In the live wiki since 2026-12-30:** the attack limit, the rules for combat abilities, how many combat talents each class type gains, all fourteen abilities, Twin Cleave, and the talents that come from existing feats. The old feat notes are kept in `_drafts/Feats/Moved to Combat Abilities`.

The classes no longer mention stance feats either, and the stance feat pages are kept for reference only. The original wording is in `_drafts/Rules/Stance Wording Removed from Classes`.

**Still only in this draft:** what happens to the remaining stance feats and sub-feats, stance requirements on race feats and items, and the new Vital Strike talents (Unerring Strike, Finishing Blow, Steady Shot, Paired Strike, Armor-Breaking Strike, and Staggering Blow).

Decided so far:

- Stance feats are removed, at least in their current form.
- Classes no longer gain stance feats at 1st level. Whether that leaves gaps is reviewed later.
- Feats that grant a new combat action become abilities, and the feats that change them become talents. Cleave is the model.
- Some stance sub-feats become normal feats, and others need more rework.
- Each ability has its own AP cost. There is no default of 3 AP.
- A character gets one attack each turn. A Focused Attack uses it, and so does an ability that attacks, so a character can't use a Focused Attack and Cleave or Vital Strike on the same turn.
- An Off-Hand Attack is separate, and can still be made in addition to the main-hand attack. Some abilities and talents use it up as well.
- New ways to gain more attacks in a round can be added later.

Everything marked **(mine)** is a suggestion to check.

# Draft Rules

## Combat Abilities

A combat ability is an action a character has learned, such as Cleave. Each one lists its AP cost, its prerequisites, and what it does.

- Combat abilities are learned permanently.
- Every ability costs AP. Stronger ones, such as Vital Strike, also cost stamina.
- A hybrid character without stamina can spend a point from their mystic pool instead. **(mine)**
- Like any other action, each ability can be used once each turn.
- An ability that makes an attack Ends Movement. **(mine)**

An ability's cost should come from how strong it is, not from filling the turn.

## Attacks Each Turn

A character has two attacks they can use each turn: their **main-hand attack** and their **off-hand attack**. Every action that attacks says which it uses.

| Action | Uses |
| ------ | ---- |
| Focused Attack | Main-hand attack |
| Off-Hand Attack | Off-hand attack. Only after the main-hand attack has been used, and with a different weapon |
| A combat ability that attacks | Main-hand attack, unless it says it uses both |
| A spell that makes an attack | Main-hand attack, as it does now |

- Once an attack has been used, no other action that uses it can be taken that turn.
- An ability that uses both can't be used after an Off-Hand Attack, and no Off-Hand Attack can be made after it. A character without a second weapon can still use it.
- Bonus attacks and attacks of opportunity don't use either one, as now. Any new way to gain more attacks in a round should be a bonus attack, or say that it doesn't use the main-hand attack.
- An ability that uses the main-hand attack isn't a Focused Attack for feats that change one, such as Rapid Shot. This is the current rule for special actions.
- Trip, Disarm, and Sunder replace an attack, so they are already limited this way. Dirty Trick, Grapple, and Reposition cost 2 AP and use neither attack, as now.

**Name:** the rules already use "abilities" for ability scores, class features, and universal abilities. The full term should be "combat ability" wherever it could be confused. **(mine)**

## Ability Talents

A talent changes a combat ability. There are two kinds:

- **Ability talents** change one ability, and require it.
- **General talents** change any ability that makes an attack, as universal talents do for spells. They also work with a Focused Attack. **(mine)**

A character chooses which talents to apply each time they use the ability, and pays any added AP or stamina. They can apply as many as they can pay for, with one limit: a talent marked **Form** changes who the ability targets or how it is delivered, and only one Form talent can be applied at a time. **(mine)**

## Learning Abilities and Talents

A character gains combat talents from their class. Each one can be spent on a new ability or on a talent, just as a caster's talent can be spent on a spell or a talent. **(mine, all numbers)**

| Class type | Combat talents |
| ---------- | -------------- |
| Martial    | 1 at 1st level, and 1 at every even level (6 by 10th) |
| Hybrid     | 1 at 1st level, and 1 at 5th and 9th level (3 by 10th) |
| Casting    | None |

- The 1st-level combat talent is only gained if this is the character's first level in a martial class, the same limit the starting stance feats have.
- The fighter's Martial Training stays, and each of its bonus feats can be taken as a combat talent instead. A fighter who does this every time has 12 by 10th level.
- A new feat, Extra Combat Talent, grants one combat talent to anyone who meets its prerequisites. It mirrors Extra Magic Talent, and is how a caster learns an ability.
- Fighter's Flexibility can grant a combat ability or talent as well as a feat.

The 1st-level combat talent also partly fills the gap left by the starting stance feats. If you'd rather start with nothing and review it later, that one entry can be removed on its own.

# Cleave and Vital Strike

These two are written in full, to be tried in the game first. Rank prerequisites are the current ones, and would be halved along with the attribute draft.

## Cleave

**Cost:** 2 AP **(mine)**
**Uses:** Main-hand attack
**Prerequisite:** Strength 13, 2 ranks in Melee

Make a single melee attack against a foe within reach. If you hit, you deal damage normally and can make a bonus attack with the same weapon against a different foe within reach. If you have at least 3 MP remaining, you can Shift between the two attacks to bring the second foe within reach.

You take a -10 penalty to all defenses until the start of your next turn.

### Cleave Talents

| Talent | Cost | Prerequisite | Effect |
| ------ | ---- | ------------ | ------ |
| Wide Cleave | 1 stamina | None | If the bonus attack hits, make another bonus attack against a third foe within reach. |
| Twin Cleave **(mine)** | +2 AP | Two-Weapon Fighting | Cleave uses both your main-hand and off-hand attack. After each attack you make as part of the Cleave, make a bonus attack against the same foe with your off-hand weapon. |
| Whirlwind Attack (Form) | +2 AP | 8 ranks in Melee | Instead of Cleave's normal attacks, make one attack against each foe within reach. You can't attack the same foe more than once. |
| Storm of Blades | +1 AP | 10 ranks in Melee | Until the start of your next turn, foes who move into your threatened area or start their turn there take slashing damage equal to your Strength or Agility modifier, whichever is higher. |
| Cleave Through | None | 12 ranks in Melee | Cleave costs 1 AP. You can't use this with a talent that adds to Cleave's AP cost. |
| Whirlwind Step | 1 stamina **(mine)** | Whirlwind Attack, 22 ranks in Melee | You can Shift between each attack of the Cleave without spending MP, up to your speed in total. |
| Surprise Follow-Through | None | Goblinoid (Orc) | The second foe you attack is Flat-Footed against your next attack. |

- Twin Cleave and Whirlwind Attack cost 6 AP together, so they can't be combined in one turn.
- The fighter talent Fighter's Cleave adds one more bonus attack for no stamina, and stays a class talent.
- Storm of Blades loses the scaling it had from Power Stance. It may need a replacement at higher ranks.

## Vital Strike

**Cost:** 1 stamina, and 2 AP or more **(the AP is mine)**
**Uses:** Main-hand attack and off-hand attack
**Prerequisite:** 2 ranks in Melee or Ranged

Make a single attack against a foe. If you hit, roll the weapon's damage dice one additional time and add them to the damage. For each additional AP you spend, roll the weapon's damage dice one more time. You must choose how much AP to spend before making the attack.

Damage modifiers and other dice are not added again, and the additional dice are not multiplied on a critical hit.

- **10 ranks:** weapon damage dice that roll a 1 count as a 2.
- **20 ranks:** roll the weapon's damage dice one additional time.
- **30 ranks:** choose a number of damage dice equal to your Focus modifier (minimum 1) before rolling. Roll each of them twice and take the better result.

| AP spent | Weapon dice | Weapon dice at 20 ranks |
| -------- | ----------- | ----------------------- |
| 2 | 2 times | 3 times |
| 3 | 3 times | 4 times |
| 4 | 4 times | 5 times |

The feat also doubles what each additional AP adds at 20 ranks. I left that out **(mine)**: with the cheaper starting cost, 4 AP would roll the dice 7 times. This way it stays at 5 times, the same as the feat gives for 4 AP now. The game will compare the two.

### Vital Strike Talents

| Talent | Cost | Prerequisite | Effect |
| ------ | ---- | ------------ | ------ |
| Charging Vital Strike | +1 AP **(mine)** | 6 ranks in Melee | Before the attack, gain MP equal to your speed divided by 5. You can only spend it to move closer to the target. |
| Unerring Strike | +1 AP | 4 ranks in Melee or Ranged | The target takes a -20 penalty to its defenses against a melee Vital Strike. A ranged Vital Strike gains a +20 bonus to the attack instead. |
| Finishing Blow | None | 4 ranks in Melee or Ranged | If the attack reduces the target to 0 hit points or lower, regain the stamina spent on Vital Strike. |
| Steady Shot | None | 6 ranks in Ranged | If you have spent no MP this turn, the weapon's effective range is doubled for this attack. You lose your remaining MP as normal. |
| Paired Strike | +1 AP | Two-Weapon Fighting | If you hit, also roll your off-hand weapon's damage dice once for each time you roll your main-hand weapon's. |
| Armor-Breaking Strike | +1 AP | 8 ranks in Melee or Ranged | Ignore half of the target's Armor Rating (rounded up) for this attack. |
| Staggering Blow | +1 AP | 12 ranks in Melee | If you hit, the target must succeed at a Resilience save or gain the Staggered condition until the end of its next turn. The save penalty is the same as for Stunning Fist. |

Everything after Charging Vital Strike is new and mine. AP spent on a talent doesn't add weapon dice, so each one is a choice between more damage and another effect.

- Charging Vital Strike is rewritten because the Charge action no longer exists.
- Creatures with Vital Strike and no stamina need a limit of their own, such as once per short rest. **(mine)**
- The fighter talent Overhead Chop stays a class talent, without its Power Stance requirement. The ranger's Deadeye Shot and the Weapon Master's Rending Strike work as they do now.

## General Talents

These work with Cleave, Vital Strike, a Focused Attack, or any other ability that attacks. If the ability makes more than one attack, the talent applies to one of them, chosen before you roll. **(mine)**

| Talent | Cost | Prerequisite | Effect |
| ------ | ---- | ------------ | ------ |
| Felling Smash | 1 Reaction | Maneuver Training, 8 ranks in Melee | If you hit with a melee attack, attempt a Trip maneuver against the target. |
| Home-Run Strike | +1 AP and 1 Reaction | Maneuver Training | If you hit with a melee attack, attempt a Shove against the target. It moves an additional 10 feet, plus 5 feet per 10 ranks in Melee. If it hits a solid obstacle it stops, and takes 1d4 damage plus 1d4 per 5 feet of movement it had left. |
| Devastating Strike | 1 stamina **(mine)** | 12 ranks in Melee or Ranged | Add a quarter of your ranks in the combat skill used to the damage of the attack. |

Devastating Strike is free now, but needs Power Stance and its penalty. The stamina cost replaces that penalty.

# The Abilities

Fourteen abilities come from existing feats. The old costs assumed a Focused Attack could be made on the same turn, so most attacking abilities are now too expensive. The new costs and the "uses" column are mine, apart from Cleave using the main-hand attack and Vital Strike using both.

| Ability | AP now | New AP | Uses | Talents it starts with |
| ------- | ------ | ------ | ---- | ---------------------- |
| Cleave | 3 | 2 | Main-hand | See above |
| Vital Strike | 3 or more | 2 or more | Both | Charging |
| Iaijutsu Strike | 3 or 4 | 2 or 3 | Main-hand | Iaijutsu Focus, Impossible Focus |
| Mug | 3 | 2 | Main-hand | Reduce the cost by 1 AP (1 stamina) |
| Impaling Strike | 3 | 2 | Main-hand | None. The rest of Impaling Grab stays a feat |
| Sunder Body and Soul | 3 | 2 | Main-hand | None yet |
| Forceful Stride | 2 | 2 | Main-hand | Move your full speed (1 stamina) |
| Whirlwind Strike | 2 | 2 | Main-hand | Hurricane Strike |
| Spin Shot | 4 | 3 | Main-hand | Extra off-hand targets, which uses both |
| Reactive Charge | 4 | 4 | Main-hand | None yet |
| Strike True | 2 | 2 | Neither | Focus as a Reaction (1 stamina), Deadeye, Deadly Strike |
| Shield Wall | 2 | 2 | Neither | Reduce the cost by 1 AP (1 stamina), Two Shields |
| Skirmisher's Patrol | 4 | 4 | Neither, it allows attacks of opportunity | Fast Patrol, Overwatch Patrol |
| Demoralizing Display | 4 | 4 | Neither | Reduce the cost to 2 AP (1 stamina) |

General talents: Devastating Strike, Felling Smash, Felling Throw, Home-Run Strike, Duelist Lunge, Punishing Kick, and Stunning Fist. The last two still need an unarmed attack.

What stands out:

- **Ranged characters have few options.** Only Vital Strike, Strike True, and Spin Shot suit a bow. New ranged abilities are probably the first gap to fill.
- **Three abilities have no talents yet**, so they would need some written.
- **Vital Strike will be the default choice**, since every weapon can use it and it scales with AP. The stamina cost limits this, but other abilities still need talents good enough to compete.

Feats that only change a Focused Attack stay feats, because they don't add an action: Rapid Shot, Double Slice, Multiattack, Dual Twirl, and Gun Kata. Reaction feats also stay for now: Parry, Riposte, Bodyguard, and Guardian. Improvised Climber and Mobile Reload stay as utility feats.

# Where Each Stance Goes

| Stance | Proposal **(mine)** | Why |
| ------ | -------- | --- |
| Blade and Brew | Normal feat | Only applies when you use an item with a Focused Attack |
| Blind Warrior | Normal feat | Only applies to concealment and unseen attackers |
| Defensive | Normal feat | Only applies while fighting defensively |
| Duelist | Normal feat, reworked | Can apply to weapons with the dueling keyword. Feinting in place of an attack needs a new form |
| Skirmisher | Normal feat | Only applies when a foe moves away from you |
| Whirlwind | Normal feat | Only applies on turns you move |
| Precision | Drop | A growing bonus to attacks with no cost, once the Reaction is gone |
| Power | Rework | Trades attack for damage. Frenzied Berserker depends on it |
| Reckless | Rework | Trades defense for attack |
| Warrior Mage | Rework | Gives up casting for attack. Better handled with the hybrid classes |

Six of the ten already have a condition built in, so they work without a stance. Power and Reckless are the real losses: if they come back, one option is a trade anyone can make on an attack, like fighting defensively.

# Where Each Sub-Feat Goes

"Feat" means a normal feat with the stance requirement removed.

| Sub-feat | Goes to | Notes |
| -------- | ------- | ----- |
| **Blade and Brew** | | |
| Effortless Activation | Feat | |
| **Blind Warrior** | | |
| Blind Adept | Feat | |
| Blind Arrow | Feat | |
| Blind Blade | Feat | |
| Blind Luck | Feat | Loses the part about entering the stance |
| Blind Stalker | Feat | |
| **Defensive** | | |
| Ambush Awareness | Rework | Only allows Total Defense, which no longer exists |
| Calculated Risk | Rework | Needs Total Defense |
| Cautious Defender | Drop | Only changes Total Defense |
| Counterattack | Feat | While fighting defensively |
| Defensive Caster | Feat | |
| Defensive Conditioning | Feat | Loses the Total Defense part |
| Defensive Redirection | Feat | |
| **Duelist** | | |
| Buckler Duelist | Feat | |
| Duelist Dodge | Feat | |
| Duelist Flurry | Feat | The dueling version of Rapid Shot |
| Duelist Lunge | General talent | Nimble Striker refers to it |
| Gauntlet Duelist | Feat | |
| Improved Guarding Gauntlet | Feat | |
| Off Balance | Feat | Works from any successful Feint |
| Parrying Duelist | Feat | |
| **Power** | | |
| Crushing Swings | Drop | Only removes a Power Stance penalty |
| Destructive | Rework | Doubles the Power Stance bonus |
| Devastating Strike | General talent | |
| Exceptional Pull | Feat | |
| Felling Smash | General talent | Uses a Reaction |
| Felling Throw | General talent | Requires Felling Smash |
| Home-Run Strike | General talent | +1 AP and a Reaction |
| Smashing Shot | Feat | Lets ranged weapons Sunder |
| Storm of Blades | Cleave talent | Its later scaling needs replacing |
| Sunder Body and Soul | Ability | |
| **Precision** | | |
| Battlefield Clarity | Feat | |
| Deadeye | Strike True talent | |
| Deadly Precision | Feat | |
| Deadly Strike | Strike True talent | Needs new numbers without Precision Stance |
| Precise Shot | Feat | |
| Precise Strike | Feat | |
| Repeated Strikes | Rework | Written for several attacks in one Focused Attack |
| Strike True | Ability | Becomes a flat +20 to the next attack |
| Threading the Needle | Rework | Increases Precision Stance damage |
| **Reckless** | | |
| Improved Reckless Maneuvers | Rework | Half of it changes Reckless Stance |
| Reckless Maneuvers | Feat | |
| Wild Swings | Feat | |
| **Skirmisher** | | |
| Aggressive Chase | Feat | |
| Fast Patrol | Skirmisher's Patrol talent | |
| Improved Skirmisher Stance | Feat | Needs a new name |
| Improved Standstill | Feat | |
| Overwatch Patrol | Skirmisher's Patrol talent | |
| Skirmisher's Patrol | Ability | |
| Standstill | Feat | |
| Tactical Step | Feat | |
| **Warrior Mage** | | |
| Empowered Body | Rework | With the stance |
| Warrior Mage's Cunning | Rework | With the stance |
| Warrior Mage's Footwork | Rework | With the stance |
| **Whirlwind** | | |
| Hurricane Strike | Whirlwind Strike talent | |
| Improved Whirlwind Stance | Feat | Needs a new name |
| Rending Winds | Feat | |
| Rushing Winds | Feat | |
| Spin Shot | Ability | |
| Whirling Blades | Feat | |
| Whirlwind Attack | Cleave talent | |
| Whirlwind Defense | Drop | Only changes Total Defense |
| Whirlwind Step | Cleave talent | |
| Whirlwind Strike | Ability | |

Many of these still use old numbers, such as "+4 dodge bonus to AC", or mention penalties from additional attacks. Those would be converted as each one moves.

# What Else Changes

## Classes that lose starting stances

| Class | Loses |
| ----- | ----- |
| Fighter | Two stance feats of choice |
| Barbarian | Power, Reckless |
| Ranger | Power, Precision |
| Rogue | Duelist, Precision |
| Blade Binder | Power, Whirlwind, or Skirmisher |
| Magus | The stance from their Spellblade Focus |
| Grim Knight | The stance from their specialization |
| Battlemage | The stance feat tied to each elemental stance |
| Demonic sorcerer | Power |
| Beast and Demon creatures | Reckless |

## Features that need a new version

- **Battlemage:** elemental stances are the class's own feature, so they can stay. Only the tie to a stance feat goes. Their bonus feats from the associated stance need a new source.
- **Fighter:** Stance Expertise at 9th level has nothing left to do. Battle Stance is the fighter's own, so it can stay without the wording about maintaining stances. Focused Power, Duelist's Focus, and Destructive Precision need rework. Tight Guard, Blind Adaptability, Heightened Senses, and Overhead Chop only need their stance requirement changed or removed.
- **Magus:** Arcane Penetration, Arcane Whirlwind, Pursuit Blade, and Spell Fencer require a stance. Secondary Spellblade Training only grants one, so it needs a new effect.
- **Grim Knight:** Vampiric Hunger only works in Power Stance.
- **Frenzied Berserker:** requires Power Stance, and its 1st-level feature increases it.
- **Steel Savage:** Steel Stance counts as Defensive Stance for prerequisites.
- **Demonic sorcerer:** Hellfire Strike only works in Power Stance.
- **Ranger, Sharpshooter, Weapon Master, and Magus (Arcane Brutality):** these build on Vital Strike. They keep working with it as an ability, and the ranger and that magus gain it as a bonus ability.

## Removed outright

- The Stance Mastery feat
- The Bonus Stance talents (generic and Blade Binder). Each could become "gain a combat talent" instead
- Entering, changing, and maintaining stances, along with their Reaction cost

## Smaller references

- Blindness (drawback) can grant the Blind Warrior feat instead.
- Stancemaster Boots have no purpose left. Warrior's Blindfold needs its stance requirement removed.
- The halfling feats Cautious Fighter, Cautious Swing, and Blundering Defense can require the Defensive feat. Cautious Swing also relies on Total Defense.
- Trap Wrecker and Risky Striker require Power Stance.
- Deflect Arrows, Double Slice, Improvised Climber, and Impossible Focus each mention a stance.
- The Culling weapon modification and Nimble Striker refer to Cleave as a feat.

# Order of Work

1. Agree on the rules for abilities, talents, and how many each class gains.
2. Try Cleave and Vital Strike in the game. Both are written in full above.
3. Write the other abilities, and move the sub-feats that become normal feats.
4. Update the classes, then remove the stance feats.

Stances stay in the live rules until step 4, so no class is left with a feature that points at nothing.

# Questions

1. Should Power and Reckless come back as a trade anyone can make on an attack, or stay out for now?
