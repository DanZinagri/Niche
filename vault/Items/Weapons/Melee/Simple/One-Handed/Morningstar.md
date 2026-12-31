---
share: true
cost: 12gp
weight: 8lb
damage: 1d8
critical: 10% / +1d8
type: B
range_increment:
category: One-Handed
proficiency: Simple
special:
tags: ['Weapons','Melee', 'One-Handed','Simple-Weapon']
keywords: Balanced, Hammer, Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "Similar to a mace, the morningstar features a spiked metal ball, allowing it to pierce in addition to dealing concussive damage."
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
