---
share: false
prerequisite: Sharpshooter 6th
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: The Sharpshooter may target a number of creatures up to his Focus modifier with his aim ability as part of a single use of aim each turn and his Aim ability now lasts until the end of his next turn.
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
