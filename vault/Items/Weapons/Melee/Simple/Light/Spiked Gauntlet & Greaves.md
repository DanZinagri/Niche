---
share: true
cost: 5gp
weight: 1lb
damage:
critical:
type: P
range_increment:
category: Light
proficiency: Simple
special: Blocking, Distracting, Strong
tags: ['Weapons', 'Melee', 'Light','Simple-Weapon']
keywords: Light, Monastic, Metal
shield_bonus:
strength_rating:
additonal_effects: "These behave the same as normal gauntlets, but change the damage type of unarmed strikes to piercing damage."
description: "A spiked gauntlet may be made of leather or metal; though usually the spikes are made of metal or other hard material. Specialty pieces may be made to enhance other body parts (such as feet, elbows, knees, ect) behaving similarly to gauntlets/greaves."
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1);
  return obj;
})

const exclusions = ['Share','Tags']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0].replace(/_/g, ' ') + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```

