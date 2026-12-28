---
name: Natural Summoner
share: false
prerequisite: Conjuration
tags: ['School-Specialization', 'Wizard']
description: The wizard reduces the action required to concentrate on his conjuration spells by 1 AP; if this reduces the concentration time to 0 it instead is able to be concentrated on as a reaction. Concentrating as a reaction must be done only once per round at the start of the wizard's turn. In addition the wizard may roll twice and take the higher result on any concentration checks needed to continue concentration on a conjuration spell.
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