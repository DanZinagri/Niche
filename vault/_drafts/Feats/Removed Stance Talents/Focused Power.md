---
share: false
prerequisite: Power Stance feat
tags: ['Fighter-Talents', 'Fighter']
description: When making an attack with a weapon while in power stance the fighter may treat the weapon as if he was wielding it in two hands for the purposes of determining the bonuses from power stance. The fighter loses this bonus until the start of his next turn if he makes any off-hand weapon attacks on his turn.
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