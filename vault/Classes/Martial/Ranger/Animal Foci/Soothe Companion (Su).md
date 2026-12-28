---
name: Soothe Companion (Su)
share: false
prerequisite: Animal Companion
tags:
  - Ranger
  - Ranger-Animal-Foci
description: You may spend one stamina to touch your animal companion as a 3 AP action to cure 1d6 points of damage. The amount cured by this ability increases by 1d6 for every 4 levels of ranger that you possess.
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
