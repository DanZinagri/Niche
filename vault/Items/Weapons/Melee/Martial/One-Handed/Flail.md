---
share: TRUE
cost: 8 gp
weight: 5 lb
damage: 1d8
critical: 10% / +1d8
type: B
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: Disarm, trip, strong
keywords: Balanced, Flail, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “ A flail is usually shaped like a mace or morningstar with the head connected to the handle with a heavy chain, making them greater at bypassing the defenses of their foes and catching them off guard.”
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