---
fileClass:
  - Talent
prerequisite: 
share: true
keyword: 
tags:
  - Meta-Talent
  - Magic-Talent
benefit: When casting a silent spell the caster may spend an additional spell point to allow a caster to cast within armor ignoring the restrictive quality of it. In addition a still spell allows a caster to cast without requiring a concentration check to be made while grappled against the grappler.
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