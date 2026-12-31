---
name: Crossbow, Light
share: TRUE
cost: 8 gp
weight: 5 lb
damage: 1d8
critical: 20% / +1d8
type: P
range: 180/360 ft
dodge_reduction: 10
armor_penetration: 1
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Simple-Weapon']
special: Move
keywords: Projectile, Trigger, Wood
shield_bonus: 
shield_rating: 
additona_effects: 
description: A simple but effective ranged weapon allowing for the untrained to effectively make attacks.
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