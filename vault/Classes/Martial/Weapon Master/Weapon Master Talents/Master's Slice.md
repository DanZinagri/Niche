---
share: false
prerequisite: Double Slice, Weapon Master 6th
tags:
  - Weapon-Master
  - Weapon-Master-Talents
description: When using the Double Slice feat the Weapon Master may use the better of both his Main and Off-hand weapon's Critical Chance and critical damage for the attack. In addition he may apply the bonuses from his weapon training to his off-hand weapon if it would be a weapon that possesses a keyword of his weapon training.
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
