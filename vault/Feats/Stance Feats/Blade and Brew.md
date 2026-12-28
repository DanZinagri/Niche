---
fileClass:
  - Feat
prerequisite: Quick Draw
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Blade and Brew Stance, you may draw alchemical items, potions, scrolls, and wands as a free action instead of a 1 AP action. Once per round, when making a Focused Attack you may also perform one of the following actions for the listed additional AP cost; taking one of these actions does not provoke attacks of opportunity even if it normally would:<ul><li>Drink a Potion (1 AP)</li><li>Activate a Scroll (2 AP)</li><li>Apply an Alchemical Item (1 AP)</li></ul>
special: 
title: Blade and Brew
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Blade and Brew Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Blade and Brew"')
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
