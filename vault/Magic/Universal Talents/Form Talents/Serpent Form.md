---
fileClass:
  - Form_Talent
prerequisite: Nature(Essence) Affinity
share: true
keyword: Nature
tags:
  - Magic-Talent
  - Form-Talents
benefit: You grant the form of a serpent.
Limbs: 1 Head, 1 Tail
Reach_Progression: Tall
Hands: No
Speed: 40 ft. land speed. 20 ft. climb speed
Natural_Weapons: 1 bite (1d6 Medium, 1d4 Small)
AC_Adjustment: +2 natural armor bonus, +1 per 5 BCB.
special: Low-Light Vision. This form is treated as a quadruped for determining its maximum carrying capacity.
Traits: "The following traits may be granted for any form:<ul><li>Constrictor: The target gains the grab martial feat as a bonus feat even if they would not meet the prerequisites. In addition the creature no longer provokes when making grapple maneuvers in this form. If the creature would already possess this feat they instead get a +5 bonus on checks made to start and maintain a grapple improving by 5 per 5 BCB (maximum +30).</li></ul>"
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags','FileClass']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```
