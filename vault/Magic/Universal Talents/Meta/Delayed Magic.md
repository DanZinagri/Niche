---
fileClass:
  - Talent
prerequisite: 
share: true
keyword: 
tags:
  - Magic-Talent
  - Meta-Talent
benefit: You delay the effect of a spell for up to 5 rounds after you use it, +1 round per BCB. You must select the amount of delay when using the effect. The area or target to be affected must be within range when the ability is used, but need not remain in your range (you or it may move) before the effect activates. Using this talent costs an additional spell point in addition to the original cost of the spell.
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