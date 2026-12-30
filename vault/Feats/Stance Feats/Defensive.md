---
fileClass:
  - Feat
prerequisite: 2 ranks in Melee or Ranged
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Defensive Stance, you reduce the penalty for fighting defensively by 5 and increase the bonus by 5. At 8 ranks in Melee and every 16 ranks thereafter, you may take an additional -5 penalty to attacks to gain an additional +5 bonus to all defenses on top of the bonus normally provided by fighting defensively. At 20 ranks in Melee, you reduce the penalty from fighting defensively by an additional 5. In addition, a character in Defensive Stance increases the bonus to defenses provided by the Total Defense action by 5 + 5 per 10 ranks in Melee.
special: 
title: Defensive
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Defensive Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Defensive"')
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