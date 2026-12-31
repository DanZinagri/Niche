---
name: Sword, Bastard
share: TRUE
cost: 35 gp
weight: 6lb
damage: 2d6
critical: 20% / +2d6
type: S or P
range_increment: 
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon']
special: Ease of Grip
keywords: Heavy, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A step between a greatsword and a longsword, though it takes much more practice to wield a bastard sword in one hand.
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