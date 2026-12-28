---
name: Putrefying Bag
type: Contact
share: true
min_rank: 1
max_rank: 10
rarity: Uncommon
complexity: Average(+0)
weight: 3 lb
tags: ['Alchemical-Items']
effect: The creature impacted by this abomination must make a Resilience(End) save or gain the Nauseated condition for rounds equal to the item’s rank.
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