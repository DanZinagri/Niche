---
name: Invigorating Destruction (Su)
share: false
prerequisite: Evocation Dedicated Study
tags: ['Wizard-Studies', 'Wizard']
description: When casting an evocation spell that deals damage, you gain a number of temporary hit points equal to the total number of dice used to determine the damage caused by the spell. Temporary hit points from this ability do not stack and last 1 hour.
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