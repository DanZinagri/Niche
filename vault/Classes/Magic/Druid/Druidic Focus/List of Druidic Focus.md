---
share: true
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Druid AND #Druidic-Focus
SORT file.name ASC
```