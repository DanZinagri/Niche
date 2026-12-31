---
share: TRUE
cost: 16 gp
weight: 9 lb
damage: 1d8/1d8
critical: 10% / +1d8
type: B
range_increment: 
category: Two-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'Two-Handed','Martial-Weapon']
special: "Counterbalance, Distracting, Tool (Perform: Dance)"
keywords: Double, Hammer, Performance, Wood or Metal
shield_bonus: 
strength_rating: 
additonal_effects: "the torch ends of this staff can be filled with lamp oil and lit ablaze to deal an additional point of fire damage."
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