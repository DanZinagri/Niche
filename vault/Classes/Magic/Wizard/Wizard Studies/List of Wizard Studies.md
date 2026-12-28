---
share: true
---
```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Wizard AND #Wizard-Studies 
SORT file.name ASC
```