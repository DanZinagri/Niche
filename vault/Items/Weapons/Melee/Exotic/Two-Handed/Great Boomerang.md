---
share: true
cost: 10 gp
weight: 10 lb
damage: 2d6
critical: 20 / x2
type: B
range_increment: 30 ft
category: Two-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Two-Handed','Exotic-Weapon']
special: Nonlethal, Concussive
keywords: Heavy, Hammer, Throwing, Metal or Wood
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A comically oversized boomerang, taking great effort to throw compared to its normal sized counterpart.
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