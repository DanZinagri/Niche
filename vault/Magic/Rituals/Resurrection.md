---
fileClass:
  - Ritual
keywords: Healing
cost: 35,550 gp
casting_time: 1 hour
component_cost: 12,250 gp
prerequisites: BCB 16th, Nature (Essence) Affinity talent
duration: Instantaneous
description: This spell restores to life a deceased creature within close range. The remains may be in any condition as long as some portion of the creature’s body still exists, and the portion used was part of the creature at the time of death; bodies completely disintegrated or destroyed are unable to be restored. The creature cannot have been dead for longer than 5 years per BCB. The caster must remain touching the remains for the duration of the spells.<br><br>Upon completion of the spell, the creature is immediately restored to full hit points with their body fully restored. The creature raised immediately gains one permanent negative level; if the target is 1st level it instead takes 2 points of constitution drain, if this constitution drain would reduce the creature to 0 constitution it cannot be resurrected.<br><br>This spell may resurrect a creature who has been ruined into an undead creature. If targeting an undead creature the creature may attempt a Willpower save to negate the spell, if the undead creature was destroyed (but a portion of them still remain), they are instead resurrected as normal. This spell cannot resurrect a creature who has died of old age.
share: true
tags:
  - Rituals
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