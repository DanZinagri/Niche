---
share: TRUE
cost: 15 gp
weight: 4 lb
damage: 1d8
critical: 19-20 / x2
type: S or P
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon']
special: deadly
keywords: Balanced, Dueling, Blade, Metal
shield_bonus: 3
shield_rating: 2
additona_effects: 
description: “This sword consists of a long straight blade, usually double-edged. The weapon serves as either a one or two-handed weapon allowing for varied combat styles of slashing attacks or piercing thrusts. Unlike the shortsword the longsword is more a weapon of the military than the citizens or even nobility.”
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