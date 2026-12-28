---
fileClass:
  - Feat
prerequisite: 
share: 
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Reckless Stance, you take a -2 penalty to AC and on Physical saves against maneuvers, but gain a +2 bonus on attack rolls.<br><br>At +5 Base Attack Bonus and every 5 points thereafter, the AC penalty and bonus to attack rolls both increase by 1. You may choose to take all, some, or none of this additional penalty, though this choice must be made before you make an attack roll (for example, a character with +20 BAB may chose to take a -3 penalty to gain a +3 bonus, rather than the full -5 penalty for a +5 bonus).
special: 
title: Reckless
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Reckless Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Reckless"')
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