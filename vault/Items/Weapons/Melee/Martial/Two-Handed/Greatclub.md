---
name: Greatclub
share: TRUE
cost: 5 gp
weight: 8 lb
damage: 1d10
critical: 10% / +2d10
type: B
range_increment: 
category: Two-Handed
proficiency: Martial
tags: ['Weapons','Two-Handed','Martial-Weapon']
special: Nonlethal, concussive
keywords: Heavy, Hammer, Wood
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A larger version of the common club, usually reinforced with metal, or made of a sturdier wood.”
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