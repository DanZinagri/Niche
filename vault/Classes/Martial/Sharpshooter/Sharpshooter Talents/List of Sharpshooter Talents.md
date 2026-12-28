---
share: true
title: List of Sharpshooter Talents
---
This page lists the various Sharpshooter Talents available to the Sharpshooter advanced class:

```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Sharpshooter AND #Sharpshooter-Talents 
SORT file.name ASC
```