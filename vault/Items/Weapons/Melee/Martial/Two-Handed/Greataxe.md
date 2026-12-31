---
name: Greataxe
share: TRUE
cost: 20 gp
weight: 12 lb
damage: 2d6
critical: 10% / +4d6
type: S
range_increment: 
category: Two-Handed
proficiency: Martial
tags: ['Weapons','Two-Handed','Martial-Weapon']
special: Disarm, Strong
keywords: Heavy, Axe, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A much heavier two-handed battleaxe.”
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