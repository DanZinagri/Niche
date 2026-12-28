---
name: Antiplague
type: Ingested
share: true
min_rank: 1
max_rank: 14
rarity: Common
complexity: Average(+0)
weight: 1 lb
tags: ['Alchemical-Items']
effect: The drinker of this gains a +1 alchemical bonus per rank on saving throws vs disease for one hour plus an additional hour per 2 ranks.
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