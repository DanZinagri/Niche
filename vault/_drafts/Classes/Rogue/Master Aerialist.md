---
name: Master Aerialist
share: false
prerequisite: Aerialist Specialization
tags:
  - Rogue
description: "The rogue has become a master of athletics. The rogue’s land speed improves by 10 feet. In addition when performing a vertical jump the rogue reduces the DC of any vertical or horizontal jump by half, and may add half her rogue levels as a class bonus to the result of any athletics check made to jump.\rFinally the rogue learns to utilize her ability of athletics to gain an edge in combat, granting her a +1 bonus on all attack and damage rolls she makes in the same round that she performed an athletics check to jump."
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
