---
share: TRUE
cost: 15 gp
weight: 5 lb
damage: 1d6
critical: 30% / +1d6
type: S
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: strong, deadly, short grip
keywords: Balanced, Dueling, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “ A short curved sword featuring a heavier hilt than a scimitar, making it a deadly weapon in close quarters combat, but less agile than other curved swords.”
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