---
share: true
cost: 6gp
weight: 9lb
damage: 1d6
critical: 10% / +2d6
type: P
range_increment:
category: Two-Handed
proficiency: Simple
special: Brace, Reach
tags: ['Weapons','Melee', 'Two-Handed','Simple-Weapon']
keywords: Balanced, Spear, Polearm, Wood
shield_bonus:
strength_rating:
additonal_effects:
description: "A longspear is the simplest form of a polearm granting reach in addition to the normal capabilities of a spear."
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
