---
name: Sling Staff
share: TRUE
cost: 25 gp
weight: 3 lb
damage: 1d8
critical: 20 / x3
type: B
range_increment: 90 ft
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: Reaction
keywords: Projectile, Sling, Throwing, Wood
shield_bonus: 
shield_rating: 
additona_effects: Unlike most thrown weapons a sling is used to throw sling bullets, such as small rocks.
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