---
share: true
cost: 50 gp
weight: 6 lb
damage: 2d6
critical: 20% / +2d6
type: P or S
range_increment: 
category: Two-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Two-Handed','Exotic-Weapon']
special: Sunder, deadly
keywords: Heavy, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: This two-handed sword has a wave-olike blade that helps make it more adept at sawing through objects.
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