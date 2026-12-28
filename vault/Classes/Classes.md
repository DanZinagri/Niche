---
share: true
title: Classes
---
This page links to the various classes in the Niche system:
## Base Classes

```dataview
Table without ID "[[/" + file.folder + "]]"  AS "Class", HitDie, BCB, Type 
FROM #Class
Sort Type ascending, file.name ascending
```

## Advanced Classes

```dataview
Table without ID "[[/" + file.folder + "]]"  AS "Class", HitDie, Type, Prerequisites 
FROM #Advanced-Class 
WHERE Type != null
Sort Type ascending, file.name ascending
```
