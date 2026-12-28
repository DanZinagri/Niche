---
name: Dart Pipe
share: TRUE
cost: 15 gp
weight: 4 lb
damage: 1d2
critical: 19-20/x3
type: P
range_increment: 10 ft
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Simple-Weapon']
special: "Free reload, Tool (Perform: Wind)"
keywords: Projectile, Performance, Throwing
shield_bonus: 
shield_rating: 
additona_effects: 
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