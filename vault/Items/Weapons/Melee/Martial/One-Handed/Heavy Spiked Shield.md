---
name: Spiked Shield, Heavy
share: TRUE
cost: 17 gp
weight: 11 lb
damage: 1d6
critical: 20 / x2
type: P
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon', 'Shield']
special: integrated, blocking, strong
keywords: Shield, Balanced, Metal
block: 20%
damage_reduction: DR 2 (physical)
strength_rating: 2
additonal_effects: 
description: “Similar to a heavy shield, this weapon deals piercing damage instead of bludgeoning damage when used to make a shield bash.”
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