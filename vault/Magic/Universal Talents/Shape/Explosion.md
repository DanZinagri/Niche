---
fileClass:
  - Talent
prerequisite: BCB 4th
share: 
keyword: 
tags:
  - Magic-Talent
  - Shape-Talent
benefit: Radius 10 feet + 5 feet per 5 BCB.
special: You can spend 1 spell point to cause a spell to target an radius instead of a single creature in a radius 10 feet + 5 feet per 5 BCB you possess within the range of the spell. You may instead choose to target an area around you instead of a single creature with a burst or 10 feet + 5 feet per 5 BCB you possess centered on yourself.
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