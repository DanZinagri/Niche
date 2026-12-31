---
fileClass:
  - Form_Talent
prerequisite: Void(Air-Anima) Affinity
share: true
keyword: Void
tags:
  - Magic-Talent
  - Form-Talents
benefit: You grant the form of a creature of the void.
Limbs: none
Reach_Progression: Long
Hands: No
Speed: 10 ft. land speed.
Natural_Weapons: 4 Tentacles (1d4 medium, 1d3 small).
AC_Adjustment: +2 natural armor bonus, +1 per 5 BCB.
special: Darkvision 60 ft. This form grants an additional 5 feet of reach to all tentacle attacks.
Traits: "The following traits may be granted for any form:<ul><li>Gibbering: All creatures within 30 feet of the creature takes a -10 penalty on concentration checks. This penalty increases by 5 per 5 BCB (maximum -30). The caster may decide if the creature gaining this trait receives this penalty to concentration or is immune to it.</li><li>Remove Speech: The creature loses the ability to speak, usually through the loss of their vocal cords or mouth; this can temporarily remove a creature's access to a bite attack as well if it is chosen to remove a creature's mouth.</li><li>Many Eyes: The target gains the all-round vision universal ability.</li><li>Tentacle Attack: (1d4 Medium, 1d3 Small) You may grant this trait multiple times. The effects stack.</li></ul>"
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