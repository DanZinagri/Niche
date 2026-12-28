---
share: false
prerequisite: Eldritch Jaunt, Eldritch Knight 6th
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: The Eldritch Knight increases the distance she is able to teleport using their Eldritch Jaunt by 10 feet. The Eldritch Knight may increase the Mystic Pool cost by 1 to double the distance normally allowed for the Eldritch Jaunt.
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
