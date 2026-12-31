---
share: TRUE
cost: 12 gp
weight: 5 lb
damage: 1d6
critical: 10% / +3d6
type: P
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: "-"
keywords: Balanced, Axe, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A larger version of the light pick, giving the wielder a handle that may be held in one or two hands.”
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