---
name: Sword, Dueling
share: TRUE
cost: 20 gp
weight: 3 lb
damage: 1d8
critical: 20% / +1d8
type: S or P
range_increment: 
category: One-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'One-Handed','Exotic-Weapon']
special: Finesse, blocking
keywords: Light, Dueling, Blade
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A slightly curved sword, it somewhat resembles a longsword with a much more elegant design allowing for greater application of dexterity than brute strength.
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