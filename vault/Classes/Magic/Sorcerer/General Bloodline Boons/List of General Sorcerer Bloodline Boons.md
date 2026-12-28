---
share: true
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Sorcerer AND #General-Bloodline AND #Bloodline-Boons
SORT file.name ASC
```