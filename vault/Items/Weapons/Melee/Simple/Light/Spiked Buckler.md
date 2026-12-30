---
share: true
cost: 5gp
weight: 5lb
damage: 1d2
critical: 20/x2
type: P
range_increment:
category: Light
proficiency: Simple
special: Blocking, Distracting, Strong
tags: ['Weapons', 'Melee', 'Light','Simple-Weapon','Shield']
keywords: Shield, Light, Dueling, Metal
block: 10%
damage_reduction: "-"
strength_rating: 0
additonal_effects: "Similar to a buckler, this weapon deals piercing damage instead of bludgeoning damage when used to make a shield bash."
description: "A small parrying shield, a buckler is the lightest of shields. Used best in a dueling environment and held in one hand. It does not offer as great of protection, but it is also easy to carry."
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

