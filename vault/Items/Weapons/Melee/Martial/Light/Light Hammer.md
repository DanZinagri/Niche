---
share: true
cost: 2gp
weight: 2lb
damage: 1d6
critical: 20/x3
type: B
range_increment: 20 ft.
category: Light
proficiency: Martial
special:
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Hammer, Throwing, Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "A lighter version of a warhammer, this weapon usually has one striking surface."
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