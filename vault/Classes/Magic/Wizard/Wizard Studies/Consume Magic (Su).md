---
name: Consume Magic (Su)
share: false
prerequisite: Arcane Reservoir, Traditionalist Casting Type
tags: ['Wizard-Studies', 'Wizard']
description: Rather than spending spell points, the wizard may choose to lose a prepared charge of a spell as a free action, granting his arcane reservoir a number of points as if he had spent spell points to refill it equal to the number of spell points that were spent on the lost spell charge.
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