---
share: true
cost: 50 gp
weight: 15 lb
damage: 2d6
critical: 10% / +4d6
type: B or P
range_increment: 
category: Two-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Two-Handed','Exotic-Weapon']
special: Sunder, reach
keywords: Heavy, Flail, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: Similar to heavy flail, the longchain flail features a longer chain allowing for greater reach to foes at distance.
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