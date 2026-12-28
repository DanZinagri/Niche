---
share: true
title: Spellblade Focus
---

Below is a list of Spellblade Focus:

```dataview
Table without ID "[" + file.name + "](/Classes/Hybrid/Magus/Spellblade Focus/" + file.name + ")" AS "Name", affinity AS "Affinity", stance AS "Stance" 
FROM #Magus AND #Spellblade-Focus
SORT file.name ASC, affinity, stance
```