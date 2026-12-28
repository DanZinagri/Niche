---
name: Fast Stealth
share: false
prerequisite: 
tags:
  - Rogue-Talent
  - Rogue
description: The rogue reduces the penalties for moving at full speed while using stealth by half. If the rogue has another ability that reduces these abilities by half she instead takes no penalty for moving at full speed while stealthing.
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