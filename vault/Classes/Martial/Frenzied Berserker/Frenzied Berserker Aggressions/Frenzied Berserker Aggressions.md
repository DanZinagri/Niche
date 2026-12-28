---
share: true
title: Frenzied Berserker Aggressions
---
This page lists both Aggressions available to a Barbarian as well as those available to the Frenzied Berserker.

```dataview
Table without ID file.name AS "Name", Prerequisite, Description
FROM (#Aggressions AND #Barbarian) OR (#Aggressions AND #Frenzied-Berserker)
SORT file.name ASC
```
