---
name: Shuriken(5)
share: TRUE
cost: 1 gp
weight: ½ lb
damage: 1d3
critical: 18-20 / x2
type: P
range_increment: 20 ft
category: 
capacity: "-"
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: Lightweight
keywords: Monastic, Throwing, Metal
shield_bonus: 
shield_rating: 
additona_effects: Shuriken are treated as ammunition for the purposes of enhancing.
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