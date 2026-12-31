---
share: TRUE
cost: 15 gp
weight: 4 lb
damage: 1d8
critical: 10% / +2d8
type: S
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: Sunder, strong
keywords: Heavy, Blade, Monastic, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “This weapon features nine rings threaded through the spine of the weapon. These rings are usually made of a heavier material to add weight and force to the weapon’s chopping power.”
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