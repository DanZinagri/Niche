---
fileClass:
  - Feat
prerequisite: 
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Skirmisher Stance, whenever a foe within your threatened area moves away from you, you may also Shift as a Reaction as long as this movement ends closer to the creature which moved away. If you take any movement other than a Shift during your next turn, treat your speed as 5 feet lower for each time you use this ability. If your speed on your next turn would be 0, you cannot use this ability.
special: 
title: Skirmisher
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Skirmisher Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Skirmisher"')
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