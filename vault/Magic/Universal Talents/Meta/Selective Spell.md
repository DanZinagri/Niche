---
fileClass:
  - Talent
prerequisite: 
share: true
keyword: 
tags:
  - Meta-Talent
  - Magic-Talent
benefit: When casting a selective spell with an area effect with a duration of instantaneous, you may choose a number of targets in the area up to your casting ability modifier. These targets are excluded from the effects of your talent. Using this talent costs an additional spell point in addition to the original cost of the spell.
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