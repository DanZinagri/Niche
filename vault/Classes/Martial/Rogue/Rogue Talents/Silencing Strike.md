---
name: Silencing Strike
share: 
prerequisite: Sneak Attack
tags:
  - Rogue-Talent
  - Rogue
description: When a creature is damaged by the rogue’s sneak attack she may spend 1 stamina to force it to make a Willpower save. On a failure the creature is rendered mute for 1 round, plus an additional round per degree of failure.
special:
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