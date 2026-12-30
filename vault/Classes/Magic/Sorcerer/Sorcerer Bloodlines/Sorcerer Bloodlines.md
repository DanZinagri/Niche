---
share: true
title: Sorcerer Bloodlines
---
Below Is a List of Sorcerer Bloodlines:

```dataview
Table without ID "[" + file.name + "](/Classes/Magic/Sorcerer/Sorcerer Bloodlines/" + file.name + ")" AS "Name", HitDie, MeleeRanks AS "Free Melee and Ranged Ranks", BCB
FROM #Sorcerer AND #Sorcerer-Bloodline 
SORT file.name ASC
```