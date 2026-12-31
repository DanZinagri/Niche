---
share: true
cost: 2gp
weight: 2lb
damage: 1d4
critical: 10% / +2d4
type: B
range_increment:
category: Light
proficiency: Martial
special: Nonlethal, Concussive
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Hammer, Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "This weapon usually consists of a wrapping around a dense core, usually a lather sheath around a metal rod. The head is usually designed to spread out the force of a blow, making it designed better at knocking out a foe than breaking bones."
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