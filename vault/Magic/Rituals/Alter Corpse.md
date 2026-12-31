---
fileClass:
  - Ritual
keywords: Necromancy
cost: 250 gp
casting_time: 10 Minutes
component_cost: 15 gp
prerequisites: Decay(Nature-Anima) Affinity
duration: 1 hour per BCB
description: This ritual grants the caster the ability to alter a corpse in a number of ways:<br><br>- Cause a corpse that is still mostly intact to lose signs of decay and take on the appearance of the creature as if it had recently died. This may also be used to hide wounds, bruisings, or other effects that would indicate how a creature died.<br>- Alter the appearance of the corpse, changing aspects such as gender, age, even height. The corpse is disguised using your Disguise skill with a +30 bonus; using the normal disguise bonuses and penalties for creatures to see through the disguise.<br>- Cause the corpse to decompose down to only a skeleton.<br><br>This spell may not be used on animated corpses such as undead.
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
