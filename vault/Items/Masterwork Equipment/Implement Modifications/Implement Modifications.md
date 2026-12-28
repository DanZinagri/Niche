---
share: true
---
```dataview
Table without ID file.name AS "Name", effect AS "Effect", slot_cost AS "Slot Cost"
FROM #Masterwork-Modifications AND #Implement-Modifications 
Sort file.name ascending
```