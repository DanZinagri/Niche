---
name: Magic Missile, Improved
share: false
prerequisite: Magic Missile, Wizard 6th
tags: ['Wizard-Studies', 'Wizard']
description: The wizard reduces the AP cost to use magic missile to 2 AP. The wizard may also increase the arcane reservoir cost by 1 to increase the damage from 1d4 to 1d6.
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