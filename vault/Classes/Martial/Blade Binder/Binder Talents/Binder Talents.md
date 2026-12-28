---
share: true
title: Binder Talents
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description"
FROM #Blade-Binder AND #Binder-Talents 
SORT file.name ASC
```