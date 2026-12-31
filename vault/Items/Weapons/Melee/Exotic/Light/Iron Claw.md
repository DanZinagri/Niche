---
name: Iron Claw
share: TRUE
cost: 2 gp
weight: 1 lb
damage: 1d4
critical: 20% / +1d4
type: S
range_increment: 
category: Light
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Light','Exotic-Weapon']
special: Disarm, grapple, Integrated
keywords: Monastic, Light, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “The weapon is similar to a scimitar though features a flat back giving it a greater weight to help focus on chopping.”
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