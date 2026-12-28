---
share: false
prerequisite: Precision Stance feat
tags: ['Fighter-Talents', 'Fighter']
description: When in Precision Stance and a creature redirects damage to their armor you may deal an additional 1 damage to that creature’s armor in addition to the damage you dealt as part of your attack. This damage increases by an additional 1 per 5 fighter levels you possess.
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