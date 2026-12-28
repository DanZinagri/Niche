---
name: Powerful Summoner
share: false
prerequisite: Conjuration, Wizard 13th
tags: ['School-Specialization', 'Wizard']
description: The wizard treats his BCB as 5 higher for determining the duration of any of his conjuration spells. If a spell already would last 24 hours or more he may instead reduce the spell point cost of the spell by 2 (minimum 0)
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