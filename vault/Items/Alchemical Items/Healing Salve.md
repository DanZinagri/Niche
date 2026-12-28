---
name: Healing Salve
type: Contact
share: true
min_rank: 1
max_rank: 20
rarity: Common
complexity: Average(+0)
weight: 1 lb
tags: ['Alchemical-Items']
effect: Once a salve is applied it begins to restore 1 HP per minute for 10 minutes plus an additional 5 minutes per rank after 1st. Any excess healing while at maximum hit points is lost.<<br><br>A creature may only apply one salve per 8 hour period. Application of additional salves provides no additional benefit.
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