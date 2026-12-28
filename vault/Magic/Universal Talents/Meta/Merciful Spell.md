---
fileClass:
  - Talent
prerequisite: BCB 3rd
share: true
keyword: 
tags:
  - Meta-Talent
  - Magic-Talent
benefit: " A spell modified by this talent deals nonlethal damage of its normal damage type. Spells modified by this talent are treated as 2 BCB lower for the purposes of determining the effects of the spell; this ability cannot reduce you below 1 BCB. Spells that cause instantaneous death for a failed save are unaffected by this talent."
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