---
name: Crossbow, Hand
share: TRUE
cost: 100 gp
weight: 2 lb
damage: 1d4
critical: 30% / +1d4
type: P
range: 100/200 ft
dodge_reduction: 10
armor_penetration: 1
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: Reaction; Compact, Lightweight
keywords: Crossbow, Projectile, Trigger, Wood
shield_bonus: 
shield_rating: 
additona_effects: 
description: A small compact crossbow allowing for firing with a single hand.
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