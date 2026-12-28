---
name: Acrobat
share: false
tags:
  - Rogue-Niche
  - Rogue
associated_Skill: Acrobatics
description: You are more nimble than most and have learned to use these skills in your work. The rogue may use their Acrobatics check in place of Athletics for the purposes of jumping. If the Rogue possesses the Agile Leaper minor perk they may use Acrobatics in place of all Athletics checks.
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
