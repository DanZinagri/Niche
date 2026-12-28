---
share: false
prerequisite: Eldritch Parry
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: Once per round if the eldritch knight’s result is two degrees of success higher than the attack roll or save attack of the spell, she may spend a mystic pool point as a reaction to instead cause the original caster to be affected by the spell as if it was cast upon them.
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
