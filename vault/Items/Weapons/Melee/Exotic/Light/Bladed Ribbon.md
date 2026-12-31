---
name: Bladed Ribbon
share: TRUE
cost: 30 gp
weight: 3 lb
damage: 1d3
critical: 10% / +2d3
type: S
range_increment: 
category: Light
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Light','Exotic-Weapon']
special: "Distracting, Reach, Serrated, Tool (Perform: Dance)"
keywords: Light, Metal, Performance
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A longer blade polearm that attaches to the haft near the middle and bottom of the blade, usually extending a bit from the blade from this point, giving it an axe-like appearance.”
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