---
fileClass:
  - Form_Talent
prerequisite: Any Affinity
share: true
keyword: Elemental
tags:
  - Magic-Talent
  - Form-Talents
benefit: " You grant the form of a type of elemental. This form talent costs an additional spell point to apply."
Limbs: none
Reach_Progression: Tall
Hands: No
Speed: 20 ft. land speed
Natural_Weapons: 2 slams (1d6 medium, 1d4 small)
AC_Adjustment: +2 natural armor bonus, +1 per 5 BCB.
special: Darkvision 60 ft. You gain Resist 1 of your elemental type improving by 1 per 5 BCB. All unarmed strikes and natural weapons in this form deal an additional 1d6 damage of your elemental type.
Traits: "The following traits may be granted for any form:<ul><li>Elemental Empowerment: Choose an elemental type matching a single type of elemental damage you possess an elemental affinity for. Each attack the target makes each round with an unarmed strike, natural attack or manufactured weapon deals additional damage of that type equal to your BCB.</li><li>Elemental Resistance: The target gains Resist 1 to a single type of elemental damage you possess an elemental affinity for. This resistance improves by 1 per 5 BCB. You may apply this trait more than once, each time selecting an additional elemental type to gain resistance against.</li><li>Blazing Speed (requires fire affinity): The target gains a +10 enhancement bonus to its land speed improving by 10 every 5 BCB. When taking the charge action creatures adjacent to the charge path (including the creature at the end of the charge) are subject to a Physical(Agi) save attack or take 1d6 + BCB fire damage; a failed save attack negates this damage.</li><li>Water Stride (requires water affinity): The target gains a swim speed equal to their land speed, the ability to breathe water freely, and may walk upon the surface of water as if it were solid ground. In addition a creature with this trait takes no penalties when attacking underwater.</li><li>Personal Winds (requires wind affinity): Ranged attacks against a creature with this trait take a penalty against the creature as if they were affected by Tier 3 wind. In addition the creature is treated as if they were 2 size categories larger when determining their speed adjustment within wind. At 5th BCB a creature with this trait is treated as if permanently under the effects of the slow fall spell.</li></ul>"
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
