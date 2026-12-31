---
name: Alchemical Bomb
type: Activated
share: true
min_rank: 1
max_rank: 9
rarity: Uncommon
complexity: Simplistic(+10)
weight: 2 lb
tags: ['Alchemical-Items']
effect: An alchemical bomb is a splash weapon with a splash radius of 5 feet. This bomb deals 2d6 elemental damage, plus an additional 1d6 per rank after 1st, on a direct hit, and minimum damage to all creatures in the splash radius. The type of elemental damage is chosen when the bomb is created.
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
