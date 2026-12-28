---
name: Venom Spray
share: false
prerequisite: Greater Venom Master specialization, Rogue 13th
tags:
  - Rogue
description: The rogue has learned to turn even her own injury into a weapon. Once per round whenever the rogue is struck by an attack with a piercing or slashing weapon she may spend 1 stamina as an reaction to splash the attacking creature with her deadly blood. Doing so deals an additional 1d4 points of damage to the rogue but allows her Rogue’s Blood poison to be treated as a contact poison with an onset of 1d2 rounds.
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
