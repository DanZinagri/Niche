---
share: TRUE
cost: 15 gp
weight: 4 lb
damage: 1d8
critical: 20 / x3
type: P
range_increment: 10 ft
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: brace
keywords: Balanced, Spear, Throwing, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “The martial version of a pitchfork usually sporting three prongs for deadlier thrusting attacks.”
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