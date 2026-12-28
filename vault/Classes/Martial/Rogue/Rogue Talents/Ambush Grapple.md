---
name: Ambush Grapple
share: false
prerequisite: Sneak Attack
tags:
  - Rogue-Talent
  - Rogue
description: When you succeed at a grapple combat maneuver against an unaware opponent you may immediately deal sneak attack damage to the target. This talent may be used with other talents with sneak attack as a prerequisite.
special:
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