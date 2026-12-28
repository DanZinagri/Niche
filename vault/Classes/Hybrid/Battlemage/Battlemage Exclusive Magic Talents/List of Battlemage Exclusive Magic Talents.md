---
share: true
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Battlemage  AND #Battlemage-Magic-Talents 
SORT file.name ASC
```