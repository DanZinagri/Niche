---
share: TRUE
cost: 25 gp
weight: 15 lb
damage: 1d6
critical: x2
type: B
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon','Shield']
special: "Blocking, Integrated, Heavy Shield, Tool (Perform: Percussion)"
keywords: Balanced, Metal, Performance, Shield
block: 20%
damage_reduction: DR 2 (physical)
strength_rating: 2
additonal_effects:  "The shield can be struck with a separate bludgeoning weapon to make a Perform: Percussion check."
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