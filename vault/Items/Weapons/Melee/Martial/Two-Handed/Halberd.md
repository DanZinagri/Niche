---
name: Halberd
share: TRUE
cost: 10 gp
weight: 12 lb
damage: 1d10
critical: 10% / +2d10
type: P
range_increment: 
category: Two-Handed
proficiency: Martial
tags: ['Weapons','Two-Handed','Martial-Weapon']
special: Reach, Brace
keywords: Polearm, Heavy, Spear, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “Halberd is similar to other polearms, though features a small axe-like head at the top with a spear-like spike protrusion.”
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