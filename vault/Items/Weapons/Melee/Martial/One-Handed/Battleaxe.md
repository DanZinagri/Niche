---
share: TRUE
cost: 10 gp
weight: 6 lb
damage: 1d8
critical: 10% / +2d8
type: S
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: Disarm, strong
keywords: Heavy, Axe, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A battleaxe may feature one blade or two. Larger than a handaxe the battleaxe allows for wielding in one or two hands allowing for greater versatility and power.”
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