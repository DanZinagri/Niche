---
name: Efficient Alchemy
share: false
prerequisite: Poisoner Niche, Rogue 4th
tags: ['Rogue-Talent', 'Rogue']
description: The rogue has learned to create poisons more efficiently, reducing the cost of any poison she creates by 10% and may add twice her rogue level to the base progress per day.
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