---
share: true
cost: 2gp
weight: 1lb
damage: 1d6
critical: 10% / +1d6
type: B
range_increment:
category: Light
proficiency: Martial
special: Blocking, Nonlethal, Concealed
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Monastic, Light, Hammer, Wood or Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "A weapon in a L shape designed to either spin or strike with the stick while covering the forearm, allowing for a balance between attack and defense."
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