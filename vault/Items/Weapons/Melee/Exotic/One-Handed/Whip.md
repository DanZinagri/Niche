---
name: Whip
share: TRUE
cost: 5 gp
weight: 2 lb
damage: 1d3
critical: 10% / +1d3
type: S
range_increment: 
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon']
special: nonlethal, finesse, reach, trip, short grip
keywords: Light, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A whip does not threaten like a normal melee weapon, but adds an additional 5ft to the reach already granted to by the reach property.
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