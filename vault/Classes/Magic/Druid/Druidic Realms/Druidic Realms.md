---
share: true
title: Druidic Realms
---

Below is a list of Druidic Realms:

```dataview
Table without ID "[" + file.name + "](/Classes/Magic/Druid/Druidic%20Realms/" + file.name + ")" AS "Name", affinity AS "Affinity", casting_mod AS "Casting Ability Modifier" 
FROM #Druid AND #Druidic-Realm 
SORT file.name ASC
```