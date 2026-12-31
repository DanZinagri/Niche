---
share: TRUE
cost: 10 gp
weight: 12 lb
damage: 1d8
critical: 10% / +3d8
type: P
range_increment: 
category: Two-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'Two-Handed','Martial-Weapon']
special: Sunder
keywords: Heavy, Axe, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A two-handed tool designed for breaking up earth and stone; a less refined version of the pick weapons, but its large nature makes it still effective against other foes.”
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