---
share: true
cost: 3gp
weight: 6lb
damage: 1d8
critical: 20/x3
type: P
range_increment: 20ft
category: Two-Handed
proficiency: Simple
special: Brace
tags: ['Weapons','Melee', 'Two-Handed','Simple-Weapon']
keywords: Balanced, Spear, Throwing, Wood
shield_bonus:
strength_rating:
additonal_effects:
description: "A spear is roughly 5 feet in length and can be thrown."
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

