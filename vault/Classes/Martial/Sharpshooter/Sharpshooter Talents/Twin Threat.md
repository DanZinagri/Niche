---
share: false
prerequisite: Sharpshooter 2nd
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: When wielding a one-handed thrown or trigger keyword their main and off-hand the Sharpshooter threatens adjacent squares with these weapons. If he already threatened with these ranged weapons he may instead increase the threatened area by 5 feet. In addition the Sharpshooter may choose to spend a reaction after making an attack of opportunity with these weapons to immediately reload them, or draw a new one in the case of thrown weapons.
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
