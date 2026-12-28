---
name: Bladed Boomerang
share: TRUE
cost: 12 gp
weight: 2 lb
damage: 1d4
critical: 18-20 / x2
type: S
range_increment: 30 ft
category: Light
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Light','Exotic-Weapon']
special: "-"
keywords: Light, Blade, Throwing, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: 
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
