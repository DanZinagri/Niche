---
fileClass:
  - Talent
prerequisite: 
share: true
keyword: 
tags:
  - Magic-Talent
  - Meta-Talent
benefit: All variable, numeric effects of a talent modified by this metamagic are maximized, treating them as if they had rolled their highest possible value. Saving throws and opposed rolls are not affected, nor are talents without random variables. Using this talent costs an additional 4 spell points in addition to the original cost of the spell.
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