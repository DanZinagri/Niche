---
share: true
title: Armor Master Talents
---

```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Armor-Master AND #Armor-Master-Talents 
SORT file.name ASC
```