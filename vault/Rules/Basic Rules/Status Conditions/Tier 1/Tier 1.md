---
share: false
---
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", type AS Type
FROM #Status-Conditions AND #Tier-1
SORT file.name ASC
```