---
name: Arcane Might
share: false
prerequisite: Wizard 6th
tags: ['Wizard-Studies', 'Wizard']
description: You may spend an arcane reservoir point as a reaction to add twice your casting ability modifier (maximum +30) to your MSB, including when resisting maneuvers. This effect lasts until the start of the wizard’s next turn.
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