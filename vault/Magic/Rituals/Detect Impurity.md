---
fileClass:
  - Ritual
keywords: Divination
cost: 2,500 gp
casting_time: 10 minutes
component_cost: 1,000 gp
prerequisites: BCB 4th, Water (Essence) Affinity talent.
duration: Instantaneous
description: You may attempt to detect the presence or absence of a disease or poison in an area of 5 feet plus 5 feet per 4 BCB around you. Make a check of 1d20 + SPB + CAM. If your check meets or exceeds the DC of the disease or poison you become aware of it and know what square it is located in; an additional degree of success allows you to pinpoint the exact object. You may make a Knowledge(Nature) check against the DC of the disease or poison to identify the specific type of disease or poison present; an appropriate profession check may be made instead, such as Profession(Toxicologist) when dealing with poisons.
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