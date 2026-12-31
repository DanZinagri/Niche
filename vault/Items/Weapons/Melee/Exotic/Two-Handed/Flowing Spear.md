---
share: true
cost: 20 gp
weight: 10 lb
damage: 1d8
critical: 10% / +2d8
type: P
range_increment: 
category: Two-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Two-Handed','Exotic-Weapon']
special: Counterbalance, Brace, Reach, finesse
keywords: Polearm, Light, Spear, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: This spear is designed to be light, aerodynamic, and perfectly balanced allowing for greater finesse than other spears.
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