---
share: true
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Magus AND #Practiced-Arcana
SORT file.name ASC
```