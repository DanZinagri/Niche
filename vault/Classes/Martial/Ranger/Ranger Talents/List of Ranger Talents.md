---
share: true
title: List of Ranger Talents
---
This page lists the various Ranger Talents available to the Ranger class.

```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Ranger AND #Ranger-Hunter-Training 
SORT file.name ASC
```