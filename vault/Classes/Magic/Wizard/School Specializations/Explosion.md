---
name: Explosion
share: false
prerequisite: Evocation, Wizard 13th
tags: ['School-Specialization', 'Wizard']
description: You may apply the Widen Spell meta talent without adjusting the spell point cost of evocation spells you cast. If the spell can only target a single creature you may instead choose to add your wizard level to the damage of the spell.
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