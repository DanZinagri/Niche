---
name: Waraxe
share: TRUE
cost: 30 gp
weight: 8 lb
damage: 1d10
critical: 20 / x3
type: S
range_increment: 10 ft
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon']
special: Disarm, Ease of Grip
keywords: Heavy, Axe, Throwing, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: Similar to a battleaxe, a waraxe is a larger variant, but takes much more training to wield in one hand.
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