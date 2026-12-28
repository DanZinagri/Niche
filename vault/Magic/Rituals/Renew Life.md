---
fileClass:
  - Ritual
keywords: Healing
cost: 1,750 gp
casting_time: 10 minutes
component_cost: 550 gp
prerequisites: BCB 5th, Nature (Eseence) Affinity talent
duration: Instantaneous
description: Each creature that participates in this ritual converts any permanent negative levels that it has into temporary negative levels which are removed after 24 hours.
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