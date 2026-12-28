---
share: true
---
```dataview
Table without ID "[[" + file.name + "]]" AS "Name", weight AS "Weight", cost AS "Cost", bcb AS "BCB"
FROM #Magic-Items AND #Body-Slot-Magic 
SORT file.name ASC
```