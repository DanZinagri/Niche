---
fileClass:
  - Talent
prerequisite: BCB 4th
share: true
keyword: 
tags:
  - Meta-Talent
  - Magic-Talent
benefit: You may spend a spell point to increase a spell’s by 1 step (touch to close, close to medium, medium to long).
special: You may apply this talent to a spell more than once, each time increasing the spell point by an additional 1 to increase the range of the spell by an additional 1 step.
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