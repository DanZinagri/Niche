---
name: Pickpocket
share: false
tags:
  - Rogue-Niche
  - Rogue
associated_Skill: Sleight of Hand
description: Humble beginnings as a simple pickpocket the rogue is adept at making the belongings of others their own. The rogue may add their level to any Sleight of Hand checks made to take an object unnoticed for the purposes of a creature attempting to notice your sleight of hand check.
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