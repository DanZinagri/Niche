---
name: Antacid
type: Ingested
share: true
min_rank: 1
max_rank: 10
rarity: Uncommon
complexity: Effortless(-10)
weight: ½ lb
tags: ['Alchemical-Items']
effect: The antacid suppresses the effects of the sickened condition for 10 minutes per rank. If the creature is nauseated it instead reduces the effect to sickness for the duration of the alchemical item.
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