---
fileClass:
  - Form_Talent
prerequisite: Nature(Essence) Affinity
share: true
keyword: Nature
tags:
  - Magic-Talent
  - Form-Talents
benefit: You grant the form of a sentient plant creature.
Limbs: 2 Arms
Reach_Progression: Long
Hands: No
Speed: 5 ft. land speed.
Natural_Weapons: 2 slams (1d6 medium, 1d4 small)
AC_Adjustment: +4 natural armor bonus, +1 per 10 BCB.
special: Darkvision 60 ft. This form grants an additional 5 feet of each to all tentacle attacks.
Traits: "The following traits may be granted for any form:<ul><li>Barkskin:  You may grant the target a +2 natural armor bonus. This trait may be applied a second time increasing the bonus to +4 natural armor bonus. This trait cannot increase the target's total natural armor bonus above +8.</li><li>Strong Roots: The target gains a bonus to MSB equal to 10 + 5 per 10 BCB (maximum +30) against reposition, grapple, and trip combat maneuvers.</li><li>Grasping Vines: If the creature’s form lacks hands but has arms they may now manipulate and hold objects as if they had hands. In addition the creature gains a +10 bonus to MSB on grapple attempts, this bonus increases by +5 per 10 BCB (maximum +30).</li><li>Vine Attack: You grant the creature a vine-like Tentacle natural weapon (1d4 Medium, 1d3 Small) You may grant this trait multiple times.</li></ul>"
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