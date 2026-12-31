---
share: TRUE
cost: 11 gp
weight: 11 lb
damage: 1d8
critical: 10% / +2d8
type: S
range_increment: 
category: Two-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'Two-Handed','Martial-Weapon']
special: Reach, blocking, strong
keywords: Polearm, Heavy, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “Similar to a bardiche, the bill usually features a spike from the back as well as two more near the top, making the weapon better at catching incoming attacks.”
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