---
name: Falcata
share: TRUE
cost: 18 gp
weight: 4lb
damage: 1d8
critical: 20% / +2d8
type: S
range_increment: 
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon']
special: "-"
keywords: Heavy, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A single-edged blade with a concave edge near the hilt that tends to be convex near the end, this allows the weapon a chopping power similar to that of an axe with more cutting edge.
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