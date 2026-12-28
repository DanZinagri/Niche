---
share: true
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Ranger AND #Ranger-Animal-Foci 
SORT file.name ASC
```
