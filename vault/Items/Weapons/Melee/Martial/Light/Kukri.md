---
share: true
cost: 8gp
weight: 2lb
damage: 1d6
critical: 20% / +1d6
type: S
range_increment:
category: Light
proficiency: Martial
special: Deadly, Strong
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Blade, Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "A kukri is a curved blade, usually slightly larger than a usual dagger, but designed exclusively for slashing attacks."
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