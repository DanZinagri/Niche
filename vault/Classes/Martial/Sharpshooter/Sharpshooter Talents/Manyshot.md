---
share: false
prerequisite: Split Shot Ranger Talent, Sharpshooter 10th
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: When using the split shot hunter training ability the Sharpshooter may make another bonus attack at a -4 penalty. In addition the Sharpshooter may now choose to direct these bonus attacks from the Split Shot and this ability at the same creature or different creatures.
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
