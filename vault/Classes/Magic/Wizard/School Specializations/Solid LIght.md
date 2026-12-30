---
name: Solid LIght
share: false
prerequisite: Illusion, Wizard 13th
tags: ['School-Specialization', 'Wizard']
description: Your illusions seem far more real than before. Illusion spells gain a +10 bonus to their save penalty against creatures; in addition any damage dealt by an illusion deals an additional number of points of damage equal to ½ the wizard’s level and may deal lethal damage should the wizard choose.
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