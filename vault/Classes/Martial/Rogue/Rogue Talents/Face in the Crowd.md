---
name: Face in the Crowd
share: false
prerequisite: 
tags:
  - Rogue-Talent
  - Rogue
description: The rogue gains a bonus equal to twice her class level (maximum +30) on Disguise and Stealth checks when 10 or more creatures of her size are within 30 feet of her. At 10th level creatures need only be within one size category of the rogue for this ability.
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