---
share: true
cost: 15gp
weight: 4lb
damage: 1d8
critical: 10% / +2d8
type: B
range_increment:
category: One-Handed
proficiency: Simple
special: "Concussive, Nonlethal, Tool (Perform: Comedy, Oratory or Sing)"
tags: ['Weapons','Melee', 'One-Handed','Simple-Weapon']
keywords: Balanced, Hammer, Performance, Wood or Metal
shield_bonus:
strength_rating:
additonal_effects:
description:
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