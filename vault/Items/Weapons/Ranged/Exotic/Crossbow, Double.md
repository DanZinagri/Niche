---
name: Crossbow, Double
share: TRUE
cost: 300 gp
weight: 18 lb
damage: 1d10
critical: 20% / +1d10
type: P
range: 180/360 ft
dodge_reduction: 10
armor_penetration: 1
category: 
capacity: 2
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: See Description
keywords: Crossbow, Projectile, Trigger, Wood
shield_bonus: 
shield_rating: 
additona_effects: "When fired a double crossbow fires two bolts instead of one, though precision damage only applies to one of the two bolts fired this way. Reloading both or a single bolt requires a full-round action."
description: 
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