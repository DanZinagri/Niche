---
name: Swordbreaker Dagger
share: TRUE
cost: 10 gp
weight: 3 lbs
damage: 1d4
critical: 19-20 / x2
type: P or S
range_increment: 10 ft
category: Light
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Light','Exotic-Weapon']
special: Disarm, sunder
keywords: Dueling, Light, Dagger, Throwing, Metal
shield_bonus: 
strength_rating: 
additonal_effects: 
description: “A polearm featuring a hammer and spike, making it nearly a longer version of a pick and a hammer in one singular weapon.”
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