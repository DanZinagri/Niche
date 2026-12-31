---
share: TRUE
cost: 10 gp
weight: 1 lb
damage: 1d6
critical: 10% / +1d6
type: S
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: blocking, distracting
keywords: Light, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A sharped combat scabbard is similar to a combat scabbard, though has a bladed edge near the end of it allowing it to deal slashing damage, making it deadlier than a normal combat scabbard.”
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