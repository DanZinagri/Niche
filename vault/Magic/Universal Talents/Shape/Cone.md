---
fileClass:
  - Talent
prerequisite: 
share: 
keyword: 
tags:
  - Magic-Talent
  - Shape-Talent
benefit: Cone 10 feet + 5 feet per BCB
special: You can spend 1 spell point to cause a spell to target a cone instead of a single creature. The cone affects an area of 10 feet + 5 feet per BCB.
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