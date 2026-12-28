---
name: Guarding Buckle
share: TRUE
cost: 3550
bcb: 5
weight: 1
tags: ['Magic-Items','Body-Slot-Magic']
effect: The wearer a number of times per day equal to their Psyche modifier (minimum 2), may choose to treat their armor's AC bonus as double for the purposes of how much damage may be redirected to it (this includes other effects that would boost the armor's AC value for redirection such as the double-plated armor feature).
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