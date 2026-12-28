---
share: true
title: Steel Savage Aggressions
---
This page lists both Aggressions available to a Barbarian as well as those available to the Steel Savage.

```dataview
Table without ID file.name AS "Name", Prerequisite, Description
FROM (#Aggressions AND #Barbarian) OR (#Aggressions AND #Steel-Savage )
SORT file.name ASC
```