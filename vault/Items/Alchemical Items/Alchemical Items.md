---
share: true
title: Alchemical Items
---
lchemy is the application of materials from both magical and mundane sources to create objects of various effects. Rather than a form of casting, alchemy instead utilizes the pharmaceutical applications of objects, as well as the magical properties of ingredients.
# Basic Alchemy

For basic alchemy, each alchemical item has a combination of rank and rarity to determine both its effectiveness and cost of production

- **Rarity**: The rarity of the item generally correlates to the base power or difficulty to create the item. The rarity determines the base Craft Difficulty, and base cost of the item.
- **Rank**: The rank of the item usually dictates the effectiveness of the item, with items starting at the minimum rank (usually rank 1). The cost of the item is directly multiplied by the rank of the item. The effect the rank has on the individual item effectiveness is determined by the item that is being used.

There are three types of mundane alchemical items, all determining how they must be applied to affect a creature.

- **Active**: Active alchemical items require a specific process to be utilized, detailed within their item description.
    - Unless otherwise specified most alchemical splash weapons are active alchemical items and are activated as part of throwing them.
- **Contact**: A contact alchemical item is applied when they come in contact with an object or creature. If the target of the contact item is unwilling it must be applied with a melee touch attack, or a ranged touch attack with a 10 foot range increment (maximum 5 range increments). All contact items may be applied to oneself or a willing creature as a 3 AP action.
- **Ingested**: The effects of these items occur once a creature consumes the item.

When an alchemical item calls for a saving throw, its save DC is usually determined by the crafter. Usually this is calculated at 10 + ½ rank bonus in craft alchemy + Intelligence Modifier + Rarity Save DC bonus. The save penalty of an effect with a DC is twice the amount the DC exceeds 10.

If the item was not crafted by a player and the save DC was not already defined for the item when it was obtained, then the minimum save DC should be the following (these bonuses include the save DC bonus for the rarity):

- Common: DC 15
- Uncommon: DC 20
- Rare: DC 25
- Exceptional: DC 30
- Legendary: DC 35

## Crafting Alchemical Items

Crafting most alchemical items requires a Profession(Alchemist) check, the base cost, progress per day, and crafting difficulty of the item is determined by the base rarity of the item. Each item also has a complexity modifier indicating how much easier or harder the check is due to the complexity of making the item; for example a Simplistic item would grant a +10 bonus on the check. If the item has a minimum rank then this is also factored into the base cost and difficulty; adding a -10 penalty per rank above 1, and increasing the gold cost incrementally based upon the rank of the item.

When the crafter makes their final profession check to finish the item, for every two degrees of success the item may be crafted at a rank higher (to the maximum rank of the listen item). The crafter may choose to craft the item at a lower rank if desired. If crafted at a higher rank, more time/progress is not required, but the crafter must supply the gold cost of the final item (paying the difference between the gold they already supplied to craft the item at base cost and the listed cost increase per additional rank). See the crafting rules under the Profession skill page for more information on crafting.

When crafting an item, the crafter may increase the save DC bonus of the item by one step by taking a -20 penalty on the check, effectively treating the item as if it was one rarity rank higher. This cannot raise the save DC bonus beyond +5.

##### Rarity Chart:

|Rarity|Base Cost|Cost Increase per rank|Craft Difficulty|Base Progress per Day|Save DC Bonus|
|---|---|---|---|---|---|
|Common|10 gp|5 gp|+0|10 gp|+1|
|Uncommon|50 gp|25 gp|-20|15 gp|+2|
|Rare|250 gp|125 gp|-40|30 gp|+3|
|Exceptional|1,250 gp|625 gp|-60|150 gp|+4|
|Legendary|6,250 gp|3,125 gp|-80|750 gp|+5|

##### Complexity Modifier:

|Complexity|Difficulty Modifier|
|---|---|
|Effortless|+20|
|Simplistic|+10|
|Average|+0|
|Difficult|-10|
|Complex|-20|
|Intricate|-40|
|Convoluted|-60|

# List of Alchemical Items
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", type AS "Type", min_rank AS "Min Rank", max_rank AS "Max Rank", rarity AS "Rank", complexity AS "Complexity", weight AS "Weight"
FROM #Alchemical-Items
SORT file.name ASC
```