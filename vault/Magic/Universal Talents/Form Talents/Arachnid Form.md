---
fileClass:
  - Form_Talent
prerequisite: Nature(Essence) Affinity
share: true
keyword: Nature
tags:
  - Magic-Talent
  - Form-Talents
benefit: You grant the form  spider or similar creature.
Limbs: 1 head, 8 legs
Reach_Progression: Long
Hands: No
Speed: 30 ft. land speed. 30 ft. climb speed
Natural_Weapons: 1 bite (1d6 Medium, 1d4 Small)
AC_Adjustment: +2 natural armor bonus, +1 per 5 BCB.
special: Darkvision 60 ft. The target does not need to attempt Climb checks to move across a vertical or horizontal surface (even if upside down).
Traits: "The following traits may be granted for any form:<ul><li>Climb: The target gains a climb speed equal to their land speed. The target does not need to attempt Climb checks to move across a vertical or horizontal surface (even if upside down). If the target already possesses a climb speed, you may instead increase the target’s existing climb speed by +5 feet per 5 BCB.</li></ul>"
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