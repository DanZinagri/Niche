---
share: true
cost: 5gp
weight: 2lb
damage: 1d3
critical: 20/x2
type: B
range_increment: 30 ft.
category: Light
proficiency: Martial
special: Nonlethal, Concussive
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Hammer, Throwing, Wood or Metal
shield_bonus:
strength_rating: 
additonal_effects: 
description: "Shaped wood or metal thrown weapons, while recreational boomerangs may return to the thrower, combat boomerangs do not return by default."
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