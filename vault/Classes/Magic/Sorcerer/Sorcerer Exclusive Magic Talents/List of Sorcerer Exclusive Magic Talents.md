---
share: true
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Sorcerer AND #Sorcerer-Magic-Talents 
SORT file.name ASC
```