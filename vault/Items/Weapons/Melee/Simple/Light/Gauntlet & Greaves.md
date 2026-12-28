---
share: true
cost: 5gp
weight: 1lb
damage:
critical:
type:
range_increment:
category: Light
proficiency: Simple
special: Unarmed
tags: ['Weapons', 'Melee', 'Light','Simple-Weapon']
keywords: Light, Monastic, Metal
shield_bonus:
strength_rating: 
additonal_effects: "Metal gloves, boots, or similar items. A creature wearing these is treated as having improved unarmed strike for the purposes of determining if they would provoke when making an unarmed strike. "
description: "A gauntlet may be made of leather or metal. Specialty pieces may be made to enhance other body parts (such as feet, elbows, knees, ect) behaving similarly to gauntlets/greaves."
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