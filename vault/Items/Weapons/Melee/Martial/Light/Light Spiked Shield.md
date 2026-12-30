---
share: true
cost: 3gp
weight: 5lb
damage: 1d4
critical: 20/x3
type: P
range_increment:
category: Light
proficiency: Martial
special: Attached, Blocking, Strong
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon','Shield']
keywords: Shield, Light, Wood or Metal
block: 15%
damage_reduction: DR 1 (physical)
strength_rating: 1
additonal_effects:
description: "A light shield is larger than a buckler, but instead of being carried it is strapped to the wielder’s arm. Unlike other shields a light shield does not directly interfere with spellcasting due to keeping the wielder’s hand more free to utilize (see the attached weapon feature). The spiked varient does piercing instead of bludgeoning."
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