---
name: Longbow
share: TRUE
cost: 50 gp
weight: 3 lb
damage: 1d8
critical: 10% / +2d8
type: P
range: 200/400 ft
dodge_reduction: 15
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Martial-Weapon']
special: Free
keywords: Projectile, Bow, Wood
shield_bonus: 
shield_rating: 
additona_effects: 
description: This weapon cannot be used while mounted.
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