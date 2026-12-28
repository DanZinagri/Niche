---
name: Hamstring Strike (Ex)
share: false
prerequisite: Sneak Attack
tags: ['Rogue-Talent', 'Rogue']
description: Whenever a rogue deals sneak attack damage to a creature their speeds are reduced by 5 feet plus an additional 5 feet per 5 rogue levels you possess (to a minimum of 5 feet). In addition, the target increases the AP cost to shift by 1 for the duration of this effect. This effect lasts for 1 round, and additional applications do not stack, but increase the duration by 1 round.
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