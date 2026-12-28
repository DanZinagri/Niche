---
fileClass:
  - Feat
prerequisite: 
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Whirlwind Stance, you gain a +4 dodge bonus to AC against attacks of opportunity provoked from your movement. Additionally, if you move more than 5 feet in a turn you gain 25% concealment against all ranged attacks until the start of your next turn.
special: 
title: Whirlwind
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Whirlwind Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Whirlwind"')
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