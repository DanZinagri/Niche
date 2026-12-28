---
name: Hide in Plain Sight
share: false
prerequisite: Rogue 10th
tags:
  - Rogue-Talent
  - Rogue
description: The rogue can use the Stealth skill even while being observed. As long as she is within 10 feet of an area of dim light, a rogue can hide herself from view in the open without anything to actually hide behind. She cannot, however, hide in her own shadow.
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