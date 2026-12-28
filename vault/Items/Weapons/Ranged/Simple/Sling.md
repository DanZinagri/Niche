---
name: Sling
share: TRUE
cost: 4 gp
weight: 1 lb
damage: 1d4
critical: 20 /x 3
type: B
range_increment: 50 ft
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Simple-Weapon']
special: Reaction; Compact
keywords: Projectile, Sling, Throwing, Wood
shield_bonus: 
shield_rating: 
additona_effects: 
description: Unlike other thrown weapons, the sling itself is not thrown and rather loads in projectiles (such as small rocks) to be hurled via the sling.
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