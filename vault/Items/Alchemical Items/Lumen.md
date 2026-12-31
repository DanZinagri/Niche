---
name: Lumen
type: Contact
share: true
min_rank: 1
max_rank: 12
rarity: Uncommon
complexity: Simplistic(+10)
weight: ½ lb
tags: ['Alchemical-Items']
effect: A clear, luminescent substance that sheds dim light 1 hour per rank. A batch of lumen can sufficiently cover a medium sized creature or object, a single 5-foot square, or scribe up to 10 pages of text.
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