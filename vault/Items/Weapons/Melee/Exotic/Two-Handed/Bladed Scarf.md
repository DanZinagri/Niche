---
share: true
cost: 12 gp
weight: 2 lb
damage: 1d6
critical: 10% / +1d6
type: S
range_increment: 
category: Two-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Two-Handed','Exotic-Weapon']
special: Disarm, Distracting, Trip, Finesse
keywords: Light, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: If proficient you deal the weapon’s damage against creatures who make a successful grapple check against you while you wield the scarf.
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