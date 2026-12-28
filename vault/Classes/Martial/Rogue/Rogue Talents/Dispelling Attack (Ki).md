---
name: Dispelling Attack (Ki)
share: false
prerequisite: Sneak Attack, Rogue 10th
tags:
  - Rogue-Talent
  - Rogue
description: A creature affected by the rogue’s sneak attack may have one of their spells dispelled. The rogue may spend 1 stamina when making a sneak attack against a target to make a dispel attempt (1d20+ your MPB) against the lowest level ongoing spell on the creature (against the caster 1d20+ the caster’s SPB). If your check is higher the effect is dispelled and immediately ends.
special:
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```