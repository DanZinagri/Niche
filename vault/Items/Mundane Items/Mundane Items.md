---
share: true
title: Mundane Items
---
###### Table-Mundane Items

```dataview
Table without ID file.name AS "Name", cost + " GP" AS "Cost", weight + " lbs." AS "Weight", effect as "Description"
FROM #Mundane-Items
SORT file.name ASC, cost ASC
```
