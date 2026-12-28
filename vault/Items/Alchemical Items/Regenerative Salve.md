---
name: Regenerative Salve
type: Contact
share: true
min_rank: 1
max_rank: 9
rarity: Rare
complexity: Average(+0)
weight: 2 lb
tags: ['Alchemical-Items']
effect: Once a salve is applied it grants fast Healing 2 for 1 minute. For each rank beyond 1st this fast healing improves by 1.<br><br>A creature may only apply one salve per 8 hour period. Application of additional salves provides no additional benefit.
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