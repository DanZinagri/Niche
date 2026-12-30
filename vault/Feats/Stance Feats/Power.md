---
fileClass:
  - Feat
prerequisite: 2 ranks in Melee or Ranged
share: true
tags:
  - Feat
  - Stance-Feat
feat_type: Stance
benefit: When in Power Stance, you take a -5 penalty on all attacks to gain a +2 bonus on all weapon damage rolls. This bonus to damage is increased by half (+50%) if you are making an attack with a weapon that adds 1.5 times your Strength modifier or more on damage rolls (such as using a melee or thrown weapon in two hands). This bonus damage does not apply to touch attacks or effects that do not deal hit point damage.<br><br>When you reach 8 ranks in the combat skill used for the attack, and every 8 ranks thereafter, before making an attack you may choose to increase the attack penalty by an additional -5 to increase the damage bonus by an additional +2 (for example, a character with 40 ranks may choose to take the maximum penalty of -30 for a +12 bonus, or a reduced penalty of -20 to gain a +8 bonus).<br><br>This feat may be used with firearm keyword weapons even though some of their attacks are touch attacks.
special: 
title: Power
---
**Prerequisite**: `= this.prerequisite`

**Benefit**: `= this.benefit`
## Power Stance Feats

```dataviewjs
let pages = dv.pages('"Feats/Stance Feats/Power"')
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