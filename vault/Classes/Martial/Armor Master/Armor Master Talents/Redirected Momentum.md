---
share: false
prerequisite: Armor Master 2nd
tags:
  - Armor-Master
  - Armor-Master-Talents
description: Once per round, when using armor redirection or armor sacrifice, you may shift after the damage has been taken and redirected. This movement may occur when it is not your turn, and does not require an action to perform. You may use this an additional time per round at Armor Master 10th.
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
