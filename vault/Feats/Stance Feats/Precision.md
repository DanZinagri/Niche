---
fileClass:
  - Feat
prerequisite: 
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Precision Stance, you gain a +5 competence bonus to all attacks which improves by an additional 5 for every 10 MPB you possess. In addition, up to 3 points of damage from your attacks is converted to precision damage. At 6 ranks in the combat skill used for the attack, and every 6 ranks thereafter, you may convert an additional point of damage per attack.
special: 
title: Precision
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Precision Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Precision"')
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