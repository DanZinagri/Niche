---
name: Antidote
type: Ingested
share: true
min_rank: 1
max_rank: "-"
rarity: Uncommon
complexity: Average(+0)
weight: 1 lb
tags: ['Alchemical-Items']
effect: One ingested, each time the creature makes a save against an ongoing poison effect, they may roll twice and take the better result on the save against the poison. This effect lasts one minute per rank.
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