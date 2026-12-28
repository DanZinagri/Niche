---
name: Pistol Sword
share: TRUE
cost: 1500 gp
weight: 12 lb
damage: 1d8 / 1d8
critical: 20 / x3 / 19-20 / x2
type: B / (P or S)
range_increment: 70 ft
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: Standard, Combination, Compact
keywords: "Firearm, Projectile, Trigger / Balanced, Blade, Metal"
shield_bonus: 
shield_rating: 
additona_effects: 
description: A one-handed firearm combined with a longsword.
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