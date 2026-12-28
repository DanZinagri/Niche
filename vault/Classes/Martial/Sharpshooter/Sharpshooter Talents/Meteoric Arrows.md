---
share: false
prerequisite: Sharpshooter 6th
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: When using the Rain of Arrows ability the you may double the ammunition consumption of the ability to improve the damage from 1d6 to 1d10. In addition you, gain an additional +2 bonus to your save attack with Rain of arrows when using this ability.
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
