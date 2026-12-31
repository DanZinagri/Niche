---
name: Duelist
share: false
tags:
  - Rogue-Niche
  - Rogue
associated_Skill: Bluff
description: When wielding a weapon with the Dueling keyword the rogue gains a +5 bonus to bluff   checks made to feint a creature and a +5 to sense motive checks made against Feints made against the rogue. This bonus increases by 5 for every 2 ranks of Bluff she possesses (maximum +30). This bonus is not increased for wielding multiple weapons with the Dueling keyword.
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
