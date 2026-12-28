---
fileClass:
  - Ritual
keywords: Transmutation
cost: 2,500 gp
casting_time: 15 minutes
component_cost: 200 gp
prerequisites: 5 BCB, Water (Essence) or Air (Essence) affinity talent.
duration: 10 minutes per BCB
description: You may cause yourself and one additional creature per BCB within 20 feet of the ritual to gain the ability to safely breathe in water as if it was air for the duration of the spell. This does not impede the creature’s ability to breathe in air.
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