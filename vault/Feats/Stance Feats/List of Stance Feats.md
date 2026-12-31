---
share: true
title: List of Stance Feats
---

**Stance feats are being replaced by [[Combat Abilities/Combat Abilities|combat abilities]] and normal feats. They are only listed here for reference, and can no longer be selected.**

Stance feats are a special type of combat feat, but have a special restriction. At the beginning of your turn you may, as a Reaction, adopt a single stance. A stance lasts until the end of a combat, or until you adopt a new stance, at which point your current stance immediately ends. Many feats use these stance feats as prerequisites but are not stance feats; if a feat has a stance feat as a prerequisite, that stance must be active to gain the benefits of that feat unless stated otherwise.

```dataview
Table without ID  "[[/" + file.folder +"/" + file.name + "]]"  AS "Name", prerequisite AS "Prerequisite"
FROM #Feat AND #Stance-Feat 
Sort Type ascending, file.name ascending
```