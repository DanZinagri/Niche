---
share: true
cost: 15gp
weight: 2lb
damage: 1d4
critical: 20% / +1d4
type: P
range_increment:
category: Light
proficiency: Martial
special: Blocking, Integrated
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Blade, Metal
shield_bonus:
strength_rating: 
additonal_effects: 
description: "Arm blades function between a tonfa and punching dagger. Once strapped to the arm the wielder also holds onto a horizontal handle, while the blade travels both outward and partially up the forearm, allowing for a weapon that is nearly impossible to disarm from the user, while providing some defense to them."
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