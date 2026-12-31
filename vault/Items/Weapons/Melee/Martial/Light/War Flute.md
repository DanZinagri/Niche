---
share: true
cost: 17gp
weight: 3lb
damage: 1d6
critical: 20% / +1d6
type: B or S
range_increment:
category: Light
proficiency: Martial
special: "Concealed, Tool (Perform: Wind)"
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Blade, Light, Metal, Performance
shield_bonus:
strength_rating:
additonal_effects:
description:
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