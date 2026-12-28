---
share: false
prerequisite: Implement Channeler style
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: If your implement is also a melee weapon, when you successfully strike a foe in melee with your implement, you may make a bonus attack with the implement channeler ability at your highest base attack bonus -5 as a reaction once per round.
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
