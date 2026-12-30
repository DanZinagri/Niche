---
share: TRUE
cost: 17 gp
weight: 11 lb
damage: 1d6
critical: 20 / x2
type: B
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons', 'Melee', 'One-Handed','Martial-Weapon','Shield']
special: integrated, blocking, strong
keywords: Shield, Balanced, Wood or Metal
block: 20%
damage_reduction: DR 2 (physical)
strength_rating: 2
additonal_effects: 
description: “A heavy shield is one of the larger shields, due to the size and weight it is both strapped to the wielder’s arm and requires them to hold onto, resulting in a heavy shield disallowing that hand from being used to hold other items, but also being the most difficult to disarm. (see the integrated weapon feature).”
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