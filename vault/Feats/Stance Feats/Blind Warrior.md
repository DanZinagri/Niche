---
fileClass:
  - Feat
prerequisite: 
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: While in Blind Warrior Stance, when you miss a target because of concealment you may reroll your miss chance percentile roll; this stance does not allow you to reroll a second time if the result is still a miss.<br><br>An invisible attacker gets no advantages related to hitting you in melee; you don't lose your Agility bonus to AC, and the attacker doesn't get the usual +2 bonus for being invisible. An invisible attacker still receives bonuses for ranged attacks, and you are still considered Flat-Footed against those attacks. If you successfully pinpoint an invisible or hidden attacker, that attacker gets no advantages related to hitting you with ranged attacks. In addition, if you have the Blinded condition, you no longer need to make an Acrobatics check to move more than half your speed in a single movement.
special: 
title: Blind Warrior
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Blind Warrior Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Blind Warrior"')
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
