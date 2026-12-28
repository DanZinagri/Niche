---
share: false
prerequisite: Fighter 3rd
tags:
  - Fighter-Talents
  - Fighter
description: When wielding a combination weapon that has a projectile weapon and a melee weapon; when making a focused attack the fighter may make a bonus attack at a -5 bonus with the projectile weapon after hitting with the melee weapon; he may only use this ability once per round.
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