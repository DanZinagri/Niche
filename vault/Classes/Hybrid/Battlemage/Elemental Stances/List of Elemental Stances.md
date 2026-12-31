---
share: true
---
```dataview
Table without ID file.name AS "Name", affinity AS "Affinity", description AS "Description" 
FROM #Battlemage  AND #Elemental-Stances 
SORT file.name ASC
```