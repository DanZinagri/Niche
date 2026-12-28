---
share: TRUE
cost: 12 gp
weight: 5 lb
damage: 1d8
critical: 20 / x3
type: B
range_increment: 10 ft
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: Sunder
keywords: Heavy, Hammer, Throwing, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A weapon consisting of a wooden haft and a metal head, similar to a mace, though with either one or two dedicate"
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