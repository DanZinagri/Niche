---
name: Crossbow, Heavy
share: TRUE
cost: 10 gp
weight: 8 lb
damage: 1d10
critical: 20% / +1d10
type: P
range: 220/440 ft
dodge_reduction: 10
armor_penetration: 2
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Simple-Weapon']
special: Full-Round
keywords: Projectile, Trigger, Wood
shield_bonus: 
shield_rating: 
additona_effects: 
description: A heavier version requiring more effort to reload than a normal crossbow.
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