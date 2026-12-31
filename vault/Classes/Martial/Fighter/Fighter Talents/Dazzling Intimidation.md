---
share: false
prerequisite: Weapon Training
tags: ['Fighter-Talents', 'Fighter']
description: The fighter applies five times his weapon training bonus (maximum +30) to Intimidate checks to demoralize a creature. If he has the Demoralizing Display combat ability, he reduces the AP cost of the ability by 1 (minimum 1). If he has the Bullying Blow feat he may use this feat an additional number of times per round equal to his weapon training bonus.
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