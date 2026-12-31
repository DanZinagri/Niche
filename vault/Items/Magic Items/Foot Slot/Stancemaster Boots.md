---
name: Stancemaster Boots
share: TRUE
cost: 2500
bcb: 5
weight: 4
tags: ['Magic-Items','Foot-Slot-Magic']
effect: Once per round a creature wearing these boots may spend a free action instead of a reaction to change or maintain a stance. When entering a new stance these boots provide a circumstance bonus to MSB when resisting maneuvers equal to five times the wearer’s Psyche modifier (minimum 5).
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