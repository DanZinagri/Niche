---
name: Helm of Protection
share: TRUE
cost: 6000
bcb: 7
weight: 4
tags: ['Magic-Items','Head-Slot-Magic']
effect: Once per day when using armor sacrifice to redirect a critical hit to your armor, you may instead treat the hit, and the resulting damage, as if the critical hit did not successfully confirm. When using this ability you may reduce the damage further by an amount equal to your Psyche modifier (minimum 0).
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```