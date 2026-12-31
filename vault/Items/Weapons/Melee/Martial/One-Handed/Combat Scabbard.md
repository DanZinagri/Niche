---
share: TRUE
cost: 8 gp
weight: 1 lb
damage: 1d6
critical: 10% / +1d6
type: B
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: blocking, nonlethal
keywords: Light, Hammer, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A combat scabbard is a scabbard for use with any weapon, but reinforced to be capable in combat allowing it to be wielded as a weapon rather than improvised.”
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