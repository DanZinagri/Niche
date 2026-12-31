---
name: Deodorizer
type: Activated
share: true
min_rank: 1
max_rank: 10
rarity: Common
complexity: Difficult(-10)
weight: 2 lb
tags: ['Alchemical-Items']
effect: When applied as a 4 AP action, the object or creature emits no smell and cannot be detected by scent for one minute per rank. Additionally, it imposes a penalty on checks to track a creature by scent equal to four times its rank for 8 hours or until the deodorizer is washed off.
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1);
  return obj;
})

const exclusions = ['Share','Tags']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0].replace(/_/g, ' ') + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```