---
name: Urumi
share: TRUE
cost: 30gp
weight: 6 lb
damage: 1d8
critical: 30% / +1d8
type: S
range_increment: 
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon']
special: reach
keywords: Balanced, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: Using a flexible blade this weapon is known as a whip sword. The blade is fine an flexible enough to be worn as a belt.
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