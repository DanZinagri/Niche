---
fileClass:
  - Form_Talent
prerequisite: Any Affinity
share: true
keyword: Elemental
tags:
  - Magic-Talent
  - Form-Talents
benefit: You grant the form of a dragon.
Limbs: 1 head, 4 legs (front 2 end in hands), 1 tail, 2 wings
Reach_Progression: Long
Hands: Yes
Speed: 40 ft. land speed, 10 ft glide speed.
Natural_Weapons: Bite (1d6 medium, 1d4 small)
AC_Adjustment: +2 natural armor bonus, +1 per 5 BCB.
special: Darkvision 60 ft., a breath weapon. The breath weapon is a 60-ft. line or a 30-ft. cone, and deals elemental damage as chosen when cast. The breath weapon deals 1d8 damage per 2 BCB, and allows a Physical(Agi) save for half damage (against 1d20 + ½ SPB of the caster + CAM). The creature must wait 1d4 rounds after using this breath weapon. A target may only possess one breath weapon at a time.
Traits: The following traits may be granted for any form:<ul><li>The creature gains a breath weapon as given by dragon form.</li><li>Double the size of a breath weapon (must possess a breath weapon to gain this trait).</li><li>Draconic Wings, at 5 BCB the creature gains a 30ft fly speed (average) +10 ft. per 5 BCB after 5th.</li><li>The scales of the creature are resistant to spells, gaining 1/2 of their natural armor bonus to AC applies against touch attacks originating from spells or spell-like abilities.</li></ul>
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
