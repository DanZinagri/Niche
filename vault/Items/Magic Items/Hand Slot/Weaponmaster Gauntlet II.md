---
name: Weaponmaster Gauntlet II
share: TRUE
cost: 14500
bcb: 9
weight: 4
tags: ['Magic-Items','Hand-Slot-Magic']
effect: Similar to the base Weaponmaster Gauntlet I, but allowing you to store 2 weapons at once, or one meant for a creature of a size category larger than the wearer.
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