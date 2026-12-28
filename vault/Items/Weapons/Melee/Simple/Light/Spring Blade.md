---
share: true
cost: 70gp
weight: 2lb
damage: 1d4
critical: 20/x2
type: P or S
range_increment: 10 ft.
category: Light
proficiency: Simple
special: Folding
tags: ['Weapons', 'Melee', 'Light','Simple-Weapon']
keywords: Light, Blade, Throwing, Metal
shield_bonus:
strength_rating:
additonal_effects:
description: "A blade attached to a wooden handle with a slot in the center, into which the blade may be folded into on the attached hinge. With the press of a switch a spring the blade outward, locking it in place. Similar to a normal dagger this weapon provides bonuses to concealing over the normal dagger."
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
