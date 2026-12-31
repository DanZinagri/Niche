---
name: Expert Leaper
share: false
prerequisite: 
tags:
  - Rogue-Talent
  - Rogue
description: When making jump checks, the rogue is always considered to have a running start. Also, when the rogue deliberately falls, an Acrobatics check (difficulty -10) allows her to ignore the first 20 feet fallen, instead of the first 10 feet.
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