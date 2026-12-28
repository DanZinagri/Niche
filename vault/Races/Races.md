---
share: true
title: Races
---
This page links to the various races in the Niche system; some races may have a race feature that is granted to all heritages of a race rather than a single type; this is commonly granted to abnormal races to give them a thematic but balanced effect.

```dataview
Table without ID "[[/Races/" + race + "]]" AS "Race", file.name AS "Heritage", size AS "Size", base_speed AS "Base Speed", ability_score_modifiers AS "Ability Score Modifiers"
FROM #Races AND #Heritages
Sort race ascending, file.name ascending
```
