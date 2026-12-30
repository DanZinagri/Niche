---
fileClass:
  - Feat
prerequisite: 
share: 
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Reckless Stance, you take a -10 penalty to all defenses and a -2 penalty on saves against maneuvers, but gain a +10 bonus to attacks.<br><br>At 10 ranks in the combat skill used for the attack, and every 10 ranks thereafter, the penalty to defenses and bonus to attacks both increase by 5, and the penalty on saves against maneuvers increases by 1. You may choose to take all, some, or none of this additional penalty, though this choice must be made before you make an attack (for example, a character with 40 ranks may choose to take a -15 penalty to gain a +15 bonus, rather than the full -30 penalty for a +30 bonus).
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