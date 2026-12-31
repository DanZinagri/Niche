---
share: true
cost: 10gp
weight: 2lb
damage:
critical: 20% / +1 set of dice
type:
range_increment:
category: Light
proficiency: Martial
special: Concealed, Unarmed
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Blade, Monastic, Metal
shield_bonus:
strength_rating: 
additonal_effects: "These may only be used with creatures possessing claw natural weapons. Once applied to the creature's claw natural weapons their claws deal damage as if one size larger. Unlike other weapons a creature cannot wear or wield claw blades sized for a creature larger than themselves."
description: "A set of blades that attach to a creature's claws."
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