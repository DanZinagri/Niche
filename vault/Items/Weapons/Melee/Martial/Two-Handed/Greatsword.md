---
name: Greatsword
share: TRUE
cost: 50 gp
weight: 8 lb
damage: 2d6
critical: 20% / +2d6
type: P or S
range_increment: 
category: Two-Handed
proficiency: Martial
tags: ['Weapons','Two-Handed','Martial-Weapon']
special: Deadly
keywords: Heavy , Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “The greatsword is a much larger variant of the longsword, though it may come in various shapes and sizes. Usually double-edged they may feature a portion of the blade not-sharpened near the bottom to allow for gripping.”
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