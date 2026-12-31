---
name: Telekinetic Mastery
share: false
prerequisite: Force
tags: ['School-Specialization', 'Wizard']
description: For every 5 wizard levels you possess you gain a +5 bonus (maximum +30) to MSB checks made as part of Force keyword spells, and an equal bonus to saves made against MSB checks originating from Force keyword spells.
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