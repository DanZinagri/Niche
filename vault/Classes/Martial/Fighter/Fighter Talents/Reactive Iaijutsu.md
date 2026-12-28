---
share: false
prerequisite: Iaijutsu Strike feat, Reactive Combatant feat.
tags: ['Fighter-Talents', 'Fighter']
description: When you successfully make an attack of opportunity as part of drawing your weapon with the Reactive Combatant feat you deal an additional 1d6 precision damage. This damage improves by 1d6 at 10th level and every 5 levels thereafter.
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