---
name: Tower Shield
share: TRUE
cost: 30 gp
weight: 40 lb
damage: 1d8
critical: 20 / x3
type: B
range_increment: 
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon','Shield']
special: Blocking, Strong
keywords: Shield, Balanced, Wood or Metal
block: 25%
damage_reduction: DR 3 (physical)
strength_rating: 4
additonal_effects: 
description: See shield description.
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