---
share: false
prerequisite: Implement Channeler style, Two-Weapon Fighting
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: If the eldritch knight is wielding an implement in each hand she may treat them as light weapons for the purposes of two-weapon fighting penalties. In addition when making attacks with an implement in her main and off-hand as part of a focused attack she may make a bonus attack at her highest base attack bonus -5.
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
