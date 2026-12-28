---
share: true
title: Blade Improvements
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description"
FROM #Blade-Binder AND #Blade-Improvements
SORT file.name ASC
```