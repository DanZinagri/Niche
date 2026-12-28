---
share: true
cost: 5 gp
weight: 16 lb
damage: 1d8
critical: 19-20 / x3
type: P
range_increment: 10 ft
category: Two-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Two-Handed','Exotic-Weapon']
special: grapple
keywords: Heavy, Spear, Throwing, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A barbed spear, designed to be difficult to remove once it has impaled a creature.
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