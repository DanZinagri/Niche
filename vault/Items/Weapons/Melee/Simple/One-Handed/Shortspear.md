---
share: true
cost: 2gp
weight: 3lb
damage: 1d6
critical: 10% / +1d6
type: P
range_increment:
category: One-Handed
proficiency: Simple
special: brace
tags: ['Weapons','Melee', 'One-Handed','Simple-Weapon']
keywords: Balanced, Spear, Throwing, Wood
shield_bonus:
strength_rating:
additonal_effects:
description: "Shaped wood with a metal tip at the end, a shortspear is usually about 3 feet in length making it suitable for throwing. Shortspears are usually similar or interchangeable with javelins."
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
