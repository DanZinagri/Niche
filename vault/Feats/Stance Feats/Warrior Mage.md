---
fileClass:
  - Feat
prerequisite: BCB 1st
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance, Magic
benefit: You enhance your physical capabilities at the cost of your casting by turning your magic inward. When in Warrior Mage Stance you lose the ability to cast spells but gain a +1 competence bonus to all attack rolls. At 5th BCB and every 5 thereafter this bonus increases by an additional +1. You must pay 1 spell point when you take the action to enter this stance; this cost must be paid every time you enter this stance, even if it was ended and reentered within the same combat.
special: 
title: Warrior Mage
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Warrior Mage Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Warrior Mage"')
// Loop through pages


for (let p of pages.sort(p => p.file.name, 'asc')){
  // dv.paragraph("<br>")  
  const frontmatter = Object.entries(p.file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
     return obj;
})
let title = p.file.name;
for (let i = 0; i < frontmatter.length; i++) {
  if (frontmatter[i][0] == 'Feat type') {
   title = title + " (" + frontmatter[i][1] + ")"
  }
  }
const exclusions = ['Share','Tags','FileClass','Feat type']

let text = "";
dv.el("h4",title);
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  dv.paragraph("<b>" + frontmatter[i][0] + "</b>:    " + frontmatter[i][1] + "<br>");
  }
  
}
}
```