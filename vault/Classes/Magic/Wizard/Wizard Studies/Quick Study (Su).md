---
name: Quick Study (Su)
share: false
prerequisite: Wizard 6th, Traditionalist Casting Type
tags: ['Wizard-Studies', 'Wizard']
description: Once per day per 6 wizard levels the wizard may spend an arcane reservoir point as a 4 AP action to lose a prepared spell charge, returning any spell points used to prepare the spell. If the wizard has no charges dependent on the spell lost in this way he may replace the spell or a single talent used in the charge with a different one from his spell source. The wizard may then replace the lost spell charge with a new spell charge of his choice.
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