---
name: Lumen, activator
type: Contact
share: true
min_rank: 1
max_rank: 9
rarity: Common
complexity: Average(+0)
weight: ½ lb
tags: ['Alchemical-Items']
effect: When mixed into lumen or sprinkled over an object coated in lumen, causes it to shed normal light in a radius of 10 feet + 5 feet per rank after 1st, and raise the light level by one step for the same distance beyond this (as if using a torch).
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