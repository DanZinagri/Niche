---
share: true
cost: 8gp
weight: 9lb
damage: 1d6
critical: 20% / +1d6
type: P
range_increment:
category: Two-Handed
proficiency: Simple
special: Brace, Reach, Tool, Strong
tags: ['Weapons','Melee', 'Two-Handed','Simple-Weapon']
keywords: Heavy, Polearm, Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "A farming implement, the item is usually a less elegant version of a trident featuring 3 or more prongs, less attuned for battle and more for utility purposes."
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

