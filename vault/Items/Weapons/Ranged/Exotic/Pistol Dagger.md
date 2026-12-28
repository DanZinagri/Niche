---
name: Pistol Dagger
share: TRUE
cost: 1100 gp
weight: 5 lb
damage: 1d8 / 1d4
critical: 20 / x3 / 19-20 x2
type: B / P
range_increment: 50 ft
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: Standard; Combination, Compact, Lightweight / Concealed, Disarm
keywords: Firearm, Projectile Trigger / Light, Blade, Metal
shield_bonus: 
shield_rating: 
additona_effects: 
description: A one-handed firearm with a dagger-sized blade attachment allowing for effective slashing attacks.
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