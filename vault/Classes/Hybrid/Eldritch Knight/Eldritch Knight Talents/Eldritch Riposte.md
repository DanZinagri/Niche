---
share: false
prerequisite: Eldritch Parry
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: Once per round if the eldritch knight succeeds at an Eldritch Parry by two degrees of success or more, she may spend a mystic pool point as a reaction to instead cause the original caster to be affected by the spell as if it was cast upon them.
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
