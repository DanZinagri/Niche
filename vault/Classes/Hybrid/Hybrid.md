---
share: true
title: Hybrid
---

Hybrid classes are classes with both access to martial and magic capabilities, usually at a slight reduction in the efficiency in both while gaining the power and flexibility of combining the two. For more information on [Martial](/Classes/Martial) and [Magic](/Classes/Magic) see their individual pages for more information.

Hybrid classes gain a combat talent at 1st level, and at 5th level and every 4 levels thereafter, used to learn [[Combat Abilities/Combat Abilities|combat abilities]] and their talents. The combat talent at 1st level is only gained if this is the character's first level in a martial or hybrid class.

```dataview
Table without ID "[[/" + file.folder + "]]"  AS "Class", HitDie, BCB, Type 
FROM #Class
WHERE Type = "Hybrid"
Sort Name ascending
```

## List of Advanced Hybrid Classes

```dataview
Table without ID "[[/" + file.folder + "]]"  AS "Class", HitDie, Type, Prerequisites 
FROM #Advanced-Class 
WHERE Type = "Hybrid"
Sort Name ascending
```