---
share: true
title: List of Unique Potions
---
```dataview
Table without ID file.name AS "Name", cost AS "Cost", craft_difficulty AS "Craft Difficulty", rank AS "Rank", rarity AS "Rarity", effect as "Effect"
FROM #Potions
Sort file.name ascending
```