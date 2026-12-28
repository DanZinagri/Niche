---
name: Anchoring Magicks
share: false
prerequisite: Rift
tags: ['School-Specialization', 'Wizard']
description: Whenever a creature attempts to teleport or summon a creature within 30 feet of you, you may attempt to block the effect. Make an opposed SPB check against the spell, using your SPB for Rift magic, as a reaction by spending a spell point. If successful this is treated as if the wizard had successfully used the counterspell talent of dispel magic against the target spell.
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