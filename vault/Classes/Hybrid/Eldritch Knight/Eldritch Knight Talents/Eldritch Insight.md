---
share: false
prerequisite: Rogue's Insight Class Feature, Rogue 4th
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: The eldritch knight may add half her levels of eldritch knight to any rogue levels she possesses for the purposes of determining the effects of her rogue insight class feature.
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
