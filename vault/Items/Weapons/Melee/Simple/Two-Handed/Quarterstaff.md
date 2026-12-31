---
share: true
cost: 2gp
weight: 4lb
damage: 1d6/1d6
critical: 10% / +1d6
type: B
range_increment:
category: Two-Handed
proficiency: Simple
special: double, blocking, nonlethal
tags: ['Weapons','Melee', 'Two-Handed','Simple-Weapon']
keywords: Balanced, Monastic, Wood
shield_bonus:
strength_rating:
additonal_effects:
description: "A quarterstaff is usually a simple piece of wood, about 5 feet in length."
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

