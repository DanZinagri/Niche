---
name: Wakizashi
share: TRUE
cost: 35 gp
weight: 2 lb
damage: 1d6
critical: 30% / +1d6
type: S
range_increment: 
category: Light
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Light','Exotic-Weapon']
special: deadly
keywords: Light, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects:  
description: “A glaive is a simple blade mounted on the end of a pole.”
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