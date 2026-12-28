---
share: false
prerequisite: Blind Adept Feat, Fighter 5th
tags: ['Fighter-Talents', 'Fighter']
description: You reduce your miss chance against opponents by 5% per 5 levels of fighter you possess while in Blind Warrior Stance (minimum 0%); in addition you may treat your ranks in Perception as 5 higher for the purposes of qualifying for feats with Blind Warrior Stance as a prerequisite.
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