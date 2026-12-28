---
name: Mirrored Monocles
share: TRUE
cost: 2000
bcb: 4
weight: 0.5
tags: ['Magic-Items','Head-Slot-Magic']
effect: This set of two monocles may be activated to allow the wearer to see through the eyes of the other monocle. When worn together by the same creature they provide no benefit, but when worn by separate creatures they allow each creature to see what the other sees up to 1,200 feet away. Each wearer may as a reaction aid another on perception and sense motive checks made while sharing vision; each wearer may only use this a number of times per day equal to their Psyche modifier (minimum 2).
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