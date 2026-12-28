---
name: Elemental Piercer
type: Contact
share: true
min_rank: 2
max_rank: "-"
rarity: Exceptional
complexity: Average(+0)
weight: 2 lb
tags: ['Alchemical-Items']
effect: Each elemental piercer is keyed to a specific elemental damage type on creation. The creature impacted by this compound has its elemental Resist reduced by 1 for every 2 ranks of this item for 1 minute. If this  would reduce the creature’s Resist below 0, it gains vulnerability against that element for the duration. This has no effect against creatures who are immune to the keyed element’s effects.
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