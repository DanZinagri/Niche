---
fileClass:
  - Ritual
keywords: Rift
cost: 5,500 gp
casting_time: 10 Minutes
component_cost: 1,500 gp
prerequisites: 14th BCB, Void (Air-Anima) affinity talent
duration: 1 day per 5 BCB
description: This ritual protects the caster as well as one additional creature per 2 BCB. The  creature choses a single plane of existence as part of casting this ritual; the creature and all other targeted creatures gain protection such as lack of air, extreme temperatures, toxicity, or other such hazardous conditions. This protection only functions on the selected plane, and can never be chosen for the creature’s home plane.
share: 
tags:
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