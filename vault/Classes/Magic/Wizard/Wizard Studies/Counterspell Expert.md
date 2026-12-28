---
name: Counterspell Expert
share: false
prerequisite: Wizard 4th, Counterspell talent
tags: ['Wizard-Studies', 'Wizard']
description: When countering a spell of another caster you may roll twice and take the better result on your dispel check against the targeted spell. You may use this ability once per day per 4 wizard levels you possess.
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