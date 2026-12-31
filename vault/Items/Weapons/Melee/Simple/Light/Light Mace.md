---
share: true
cost: 8gp
weight: 4lb
damage: 1d6
critical: 10% / +2d6
type: B
range_increment:
category: Light
proficiency: Simple
special: Strong
tags: ['Weapons', 'Melee', 'Light','Simple-Weapon']
keywords: Light, Hammer, Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "A weapon consisting of a metal head attached to a wooden or metal shaft."
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1);
  return obj;
})

const exclusions = ['Share','Tags']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0].replace(/_/g, ' ') + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```
