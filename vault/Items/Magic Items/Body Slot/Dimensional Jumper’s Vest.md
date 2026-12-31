---
name: Dimensional Jumper’s Vest
share: TRUE
cost: 10000
bcb: 8
weight: 2
tags: ['Magic-Items','Body-Slot-Magic']
effect: The wearer of this vest may spend a reaction to gain a +25 competence bonus to an Athletics check they are currently attempting to make to jump. In addition a number of times per day equal to the wearer’s Psyche modifier (minimum 2), the wearer can teleport up to 30 feet as a 2 AP action.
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