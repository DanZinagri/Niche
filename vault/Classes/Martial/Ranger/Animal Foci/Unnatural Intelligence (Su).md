---
name: Unnatural Intelligence (Su)
share: false
prerequisite: Animal Companion, Ranger 8th
tags:
  - Ranger
  - Ranger-Animal-Foci
description: The ranger's  animal companion removes the penalty to intelligence from the Animal type. The animal companion does not gain the ability to speak any languages but automatically understands all languages the ranger can speak. Adjust the companion's skill points as normal for this adjustment in intelligence.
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
