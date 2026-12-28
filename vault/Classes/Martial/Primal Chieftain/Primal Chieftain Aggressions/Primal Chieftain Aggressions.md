---
share: true
title: Primal Chieftain Aggressions
---
This page lists both Aggressions available to a Barbarian as well as those available to the Primal Chieftain.

```dataview
Table without ID file.name AS "Name", Prerequisite, Description
FROM (#Aggressions AND #Barbarian) OR (#Aggressions AND #Primal-Chieftain)
SORT file.name ASC
```
