---
name: Precision Vest
share: TRUE
cost: 35000
bcb: 10
weight: 6
tags: ['Magic-Items','Body-Slot-Magic']
effect: The wearer of this vest as a reaction may add the wearer’s Psyche modifier (minimum 4) to a single % roll they are making against miss chance for an attack roll or against spell resistance. If an ability would allow for a reroll this benefit only applies to a single roll and an additional reaction must be spent to benefit the reroll.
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