---
share: true
title: Drugs
---
Below is a List of Various Drugs available

```dataview
Table without ID "[[" + file.name + "]]" AS "Name", type AS "Type", onset_time AS "Onset Time", duration AS "Duration", dc AS "DC", save_type AS "Save Type", price AS "Price"
FROM #Drugs
Sort file.name ascending
```