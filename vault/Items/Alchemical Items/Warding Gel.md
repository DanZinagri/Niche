---
name: Warding Gel
type: Active
share: true
min_rank: 1
max_rank: 7
rarity: Rare
complexity: Average(+0)
weight: 3 lb
tags: ['Alchemical-Items']
effect: Warding Gel is keyed to a specific element upon creation and grants Resist 1 to that element plus an additional 1 per 2 ranks after 1st. This gel is applied to armor, skin, or clothing over the course of a minute. Once applied, the warding gel persists until it prevents an amount of elemental damage equal to five times its rank, after which it flakes off harmlessly.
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