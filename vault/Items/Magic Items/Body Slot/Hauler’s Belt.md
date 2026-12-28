---
name: Hauler’s Belt
share: TRUE
cost: 1000
bcb: 3
weight: 8
tags: ['Magic-Items','Body-Slot-Magic']
effect: The wearer of this belt treats their carrying capacity as 3x its normal value; as normal this value is additive with any other multipliers due to size or if the creature is a quadruped.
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