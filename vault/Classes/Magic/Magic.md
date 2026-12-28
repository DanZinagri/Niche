---
share: true
title: Magic
---

Below is the various magic classes of the system. For more information on magic classes please see the [[Magic Rules]] page.

## Spell Prowess Bonus

Spell Prowess Bonus (SPB) is a representation of one level in casting classes. Similar to Martial Prowess Bonus (MPB) this helps determine a portion of the scaling on spells and abilities between classes. This is usually used to determine what the foe must roll against for saves; meaning as long as one continues taking levels in casting classes their spells may remain the appropriate power for the level they’re at.

```dataview
Table without ID "[" + file.name + "](/Classes/"+ Type +"/" + file.name + ")"  AS "Class", HitDie, BCB, Type 
FROM #Class 
WHERE Type = "Magic"
Sort Name ascending
```