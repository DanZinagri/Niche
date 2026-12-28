---
share: true
title: Weapon Master Talents
---

```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Weapon-Master AND #Weapon-Master-Talents 
SORT file.name ASC
```