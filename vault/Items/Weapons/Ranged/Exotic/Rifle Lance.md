---
name: Rifle Lance
share: TRUE
cost: 2300 gp
weight: 15 lb
damage: 1d10 / 1d8
critical: 10% / +2d10, 10% / +2d8
type: B / P
range: 220/440 ft
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: Full-Round; Combination / Brace, Reach
keywords: Firearm, Projectile, Trigger / Balanced, Spear, Metal
shield_bonus: 
shield_rating: 
additona_effects: 
description: A two-handed firearm with a longer bayonet-style attachment, allowing for jabbing attacks in addition to the function of the lance.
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