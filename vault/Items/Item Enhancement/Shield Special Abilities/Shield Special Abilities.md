---
share: true
---
```dataview
Table without ID file.name AS "Name", "+" + price AS "Price ",effect AS "Effect"
FROM #Item-Enhancements AND #Shield-Enhancements
Sort file.name ascending
```