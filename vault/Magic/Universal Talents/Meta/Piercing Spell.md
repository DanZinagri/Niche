---
fileClass:
  - Talent
prerequisite: BCB 2nd
share: true
keyword: 
tags:
  - Meta-Talent
  - Magic-Talent
benefit: You may spend a spell point to cast a piercing spell against a target with spell resistance. Treat the spell resistance of the target as 5 lower for every 5 BCB you possess (minimum 5 lower).
special:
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