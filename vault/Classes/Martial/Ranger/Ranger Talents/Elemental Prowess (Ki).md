---
share: false
prerequisite: Ranger 7th, Empowered Arrow hunter training
tags:
  - Ranger-Hunter-Training
  - Ranger
description: The ranger’s empowered arrow is now always active and does not require a point of stamina to begin; instead the effect applies to any weapon he is currently wielding but the effect no longer applies to any weapon he is no longer holding. The damage from the empowered arrow ability improves to 2d6. In addition if the ranger is capable of choosing multiple elements for his empowered arrow ability he may choose which element his weapon deals on each attack it makes; this damage is based on the affinity talent’s associated element.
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
