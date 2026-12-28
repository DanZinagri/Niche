---
fileClass:
  - Ritual
keywords: Healing
cost: 3,400 gp
casting_time: 1 hour
component_cost: 500gp + (100gp x DC of disease)
prerequisites: BCB 4th, Water (Essence) Affinity talent
duration: Instantaneous
description: You may attempt to remove a disease currently affecting a creature. Make a check of SPB + CAM against the DC of the disease, if successful the creature is treated as having made a successful save against the disease; this ritual may only be used once per day on a creature. If the disease has no cure condition treat the DC of the disease as 5 higher when performing this ritual; if successful the disease is instead removed from the creature.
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