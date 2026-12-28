---
name: Sword Cane
share: TRUE
cost: 45 gp
weight: 4 lb
damage: 1d6
critical: 19-20 / x2
type: P
range_increment:
category: One-Handed
proficiency: Martial
tags: ['Weapons','One-Handed','Martial-Weapon']
special: Finesse, Folding; Short Grip
keywords: Light, Blade, Metal
shield_bonus: 
strength_rating: 
additonal_effects: "A sword cane always comes with a combat scabbard and may be hidden with sleight of hand within its scabbard; it does not count as a size category smaller as a normal folding weapon."
description: "The sword can is similar to a rapier with a more compact and discreet design, so when combined with its scabbard takes on the appearance of a walking cane."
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