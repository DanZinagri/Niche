---
share: false
prerequisite: Weapon Training(Monastic)
tags: ['Fighter-Talents', 'Fighter']
description: If you have selected the Monastic keyword, you may apply your weapon training bonus to your natural weapons in addition to weapons with the monastic keyword. In addition you gain Feral Combat Enhancement as a Bonus feat, if you already possess this feat you may instead select a different Combat feat.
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
