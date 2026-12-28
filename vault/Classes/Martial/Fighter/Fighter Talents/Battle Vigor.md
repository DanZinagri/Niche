---
share: false
prerequisite: Battle Focus talent
tags: ['Fighter-Talents', 'Fighter']
description: When in Battle Focus you gain fast healing 1, this fast healing increases by 1 per 6 fighter levels you possess. In addition, once per battle focus you may spend 1 stamina as a 2 action to heal a number of hit points equal to 1d6 + your levels in fighter, but doing so reduces the duration of your battle focus by 2 rounds.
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