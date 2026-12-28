---
fileClass:
  - Ritual
keywords: Healing
cost: 4,550 gp
casting_time: 10 Minutes
component_cost: 2,500 gp
prerequisites: BCB 8th, Water (Essence) Affinity talent
duration: Instantaneous
description: You may attempt to remove all curse effects from a creature or object within range, making a SPB check (1d20 + SPB) against a DC of 11 + the SPB of the curse. If the creature possesses multiple curses, compare the SPB check against all curses the creature possesses individually, rather than requiring a new roll for each curse. On a success, the curse(s) are dispelled, this includes permanent curse effects.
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