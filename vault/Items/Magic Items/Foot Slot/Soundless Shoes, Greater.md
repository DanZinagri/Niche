---
name: Soundless Shoes, Greater
share: TRUE
cost: 12500
bcb: 8
weight: 2
tags: ['Magic-Items','Foot-Slot-Magic']
effect: These shoes function like the lesser soundless shoes, but in addition when activated allow the wearer to perform a run or charge action at a -10 penalty to their stealth check. Normally a creature cannot perform a run or charge as part of stealth.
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