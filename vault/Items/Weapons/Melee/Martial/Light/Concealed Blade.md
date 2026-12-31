---
share: true
cost: 25gp
weight: 2lb
damage: 1d4
critical: 20% / +1d4
type: P
range_increment:
category: Light
proficiency: Martial
special: Integrated
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Blade, Metal
shield_bonus:
strength_rating: 
additonal_effects: "A concealed blade is a spring-mounted knife allowing for the right presses or gestures to be released. A concealed blade releases the blade from its hidden compartment as a reaction, but requires a full-round action to rearm.<br><br>If applied to boots the blade hampers movement reducing your land speed by 5 feet (minimum 5 feet); this penalty stacks if the wielder has another extended blade on their other foot.<br><br>If applied to bracers the blade extends from the under the arm near the wrist. This makes wielding and manipulating other objects more difficult and applies a -20 penalty to all attacks and a -20 penalty to all skill checks utilizing that hand that aren't the concealed blade itself."
description: "A blade built into boots or bracers, allowing for quick access while also concealing the weapon while it is retracted."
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
