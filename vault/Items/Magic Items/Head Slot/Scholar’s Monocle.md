---
name: Scholar’s Monocle
share: TRUE
cost: 5500
bcb: 6
weight: 1
tags: ['Magic-Items','Head-Slot-Magic']
effect: The wearer of this monocle may spend a reaction when they fail to identify a creature using a knowledge check. The monocle attempts to identify the creature allowing the wearer to roll again with a circumstance bonus to the check equal to the wearer’s Psyche modifier; despite the previous failure. This ability may only be used once per knowledge check and cannot be used to re-attempt the same knowledge check an additional time after the first retry.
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