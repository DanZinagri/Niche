---
share: TRUE
cost: 4 gp
weight: 1 lb
damage: 1d8
critical: 19-20 / x3
type: S
range_increment: 30 ft
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: Finesse, short grip.
keywords: Light, Blade, Throwing, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A bladed wheel, a chakram, is primarily designed for throwing. A chakram wielded without weapon finesse has a 50% chance of damaging the wielder for 1d4 damage per attack.”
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