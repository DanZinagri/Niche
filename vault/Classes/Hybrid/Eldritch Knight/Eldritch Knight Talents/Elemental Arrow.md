---
share: false
prerequisite: Force Arrow, Eldritch Knight 4th
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: As a reaction the Eldritch Knight may cause her force arrows to instead be converted to an elemental type matching one of her known or prepared affinity talents. When converting her arrows she deals an additional 1d6 damage of the chosen element’s type.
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
