---
name: Sawtoothed Sabre
share: TRUE
cost: 35 gp
weight: 2 lb
damage: 1d8
critical: 20% / +1d8
type: S
range_increment: 
category: Light
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Light','Exotic-Weapon']
special: Deadly, serrated
keywords: Light, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A much larger warhammer, giving a similar shape, but much larger handle and heavier end.”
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