---
share: true
---

```dataview
Table without ID file.name AS "Name", prerequisite AS "Prerequisite", description AS "Description" 
FROM #Fighter AND #Fighter-Talents 
SORT file.name ASC
```