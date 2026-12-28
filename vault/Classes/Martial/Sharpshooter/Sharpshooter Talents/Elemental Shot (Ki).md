---
share: false
prerequisite: Empowered Arrow Ranger Talent
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: The Sharpshooter may choose a single elemental damage type upon gaining this talent (Fire, Void, Cold, etc..), and may choose this elemental damage as a damage type his empowered arrow may deal and their damage from empowered arrow improves by 2d4.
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
