---
fileClass:
  - Form_Talent
prerequisite: Air(Essence) Affinity
share: true
keyword: Air
tags:
  - Magic-Talent
  - Form-Talents
benefit: You grant the form of a flying animal or magical beast.
Limbs: 1 head, 2 legs, 2 wings
Reach_Progression: Tall
Hands: No
Speed: 20 ft. land speed, 20 ft. glide speed. At 5 SPB grants a 40ft fly speed (average) +10 ft. per 5 SPB after 5th. Maneuverability improves by one category for every 10 SPB.
Natural_Weapons: 2 talons (1d4 medium, 1d3 small)
AC_Adjustment: +2 natural armor bonus, +1 per 5 BCB.
special: Darkvision 60 ft
Traits: The following traits may be granted for any form:<ul><li>Two talon natural weapons (1d4 medium). This may be granted once per pair of legs the creature possesses.</li><li>Two wings and its glide or flight speed as that granted by Avian Form.</li><li>Two wing attacks (secondary, 1d4 Medium, 1d3 Small) May be given once per pair of wings possessed.</li><li>The creature can hover without a acrobatics check. If the creature is Large or larger and hovers within 20 feet of the ground in an area with lots of loose debris, the draft from its wings creates a cloud with a radius of 60 feet. The winds generated can snuff torches, small campfires, exposed lanterns, and other small, open flames of non-magical origin. Clear vision within the cloud is limited to 10 feet. Creatures have concealment at 15 feet to 20 feet. At 25 feet or more, creatures have total concealment. (Requires wings and a fly speed)</li><li>The target’s flight maneuverability improves by one step, +1 per 10 BCB. (Requires a fly speed)</li></ul>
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
