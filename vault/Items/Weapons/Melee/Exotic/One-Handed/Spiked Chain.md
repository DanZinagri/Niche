---
name: Chain, Spiked
share: TRUE
cost: 25 gp
weight: 10 lb
damage: 1d8
critical: 20% / +1d8
type: B or P
range_increment: 
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon']
special: Finesse, Trip
keywords: Light, Flail, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A simple yet difficult to master weapon, the spiked chain is as its name suggests, making it a weapon similar to a flail.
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