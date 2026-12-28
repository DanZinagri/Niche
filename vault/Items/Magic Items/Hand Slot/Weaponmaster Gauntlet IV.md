---
name: Weaponmaster Gauntlet IV
share: TRUE
cost: 104500
bcb: 15
weight: 4
tags: ['Magic-Items','Hand-Slot-Magic']
effect: Similar to the base Weaponmaster Gauntlet I, but allowing you to store 8 weapons at once, 4 weapons meant for a creature one size larger, two meant for a creature two sizes larger, or one meant for a creature of three size categories larger than the wearer.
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