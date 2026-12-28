---
name: Eternal Youth (Ex)
share: false
prerequisite: Wizard 20th, Transmutation Dedicated Study
tags: ['Wizard-Studies', 'Wizard']
description: You discover the cure for aging, taking no penalty to your physical ability scores from age. If you are already taking such penalties, they are removed at this time. In addition you become immune to magical aging effects.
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