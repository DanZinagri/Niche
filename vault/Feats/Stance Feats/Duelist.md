---
fileClass:
  - Feat
prerequisite: Improved Feint
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: Once per round when in Duelist Stance, you may perform a Feint in place of a single melee attack. In addition, when wielding a weapon with the dueling keyword you gain a +5 bonus to attacks and +1 bonus to damage rolls against enemies that only you threaten, and a +5 bonus to Bluff checks made to Feint a target or on Sense Motive checks against foes attempting to Feint you.
special: 
title: Duelist
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Duelist Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Duelist"')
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