---
share: TRUE
cost: 19 gp
weight: 10 lb
damage: 1d8
critical: 10% / +1d8
type: P
range: 40/80 ft
category: Two-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'Two-Handed','Martial-Weapon']
special: "Counterbalance, Distracting, Reach, Tool (Perform: Dance, Wind)"
keywords: Heavy, Performance, Polearm, Spear, Throwing, Metal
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