---
fileClass:
  - Talent
prerequisite: 
share: true
keyword: 
tags:
  - Meta-Talent
  - Magic-Talent
benefit: This talent allows a spell that normally targets an area of effect to instead target a single creature. Spells modified by focused spell that target a single creature gain a +10 bonus to their save penalty and Dodge Reduction against that creature. Using this talent costs an additional spell point in addition to the original cost of the spell.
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