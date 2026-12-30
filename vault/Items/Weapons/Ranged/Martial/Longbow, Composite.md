---
name: Longbow, Composite
share: TRUE
cost: 400 gp
weight: 3 lb
damage: 1d8
critical: 20 / x3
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
description: This weapon cannot be used while mounted; This weapon deals 1.5x str modifier (maximum +6) on ranged attacks instead of the usual 1x (maximum +4). A composite longbow requires a 15 strength to wield or you take a -10 penalty on all attacks with it.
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