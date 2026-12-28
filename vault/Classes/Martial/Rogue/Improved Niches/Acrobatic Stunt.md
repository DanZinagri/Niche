---
name: Acrobatic Stunt
share: false
prerequisite: Acrobat Niche
tags:
  - Rogue
  - Improved-Niches
description: |-
  The rogue treats her movement speed as 5 feet faster for every 5 ranks of Arcobatics she possesses (minimum 5 feet), for the purposes of determining the maximum distance she may move when making a check to jump. 

  In addition the rogue’s quick reflexes has given them additional benefits, granting it a +2 bonus to initiative and Physical saving throws as long as she has 1 point of stamina remaining.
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
