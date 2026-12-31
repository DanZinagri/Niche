---
name: Soundless Shoes, Lesser
share: TRUE
cost: 2500
bcb: 5
weight: 2
tags: ['Magic-Items','Foot-Slot-Magic']
effect: The wearer of these shoes may activate them as a 2 AP action. While active the shoes negate all noise caused through walking on any surface, negating the -10 penalty for moving up to your speed while attempting to stealth.<br><br>This effect lasts for 1 minute and may be activated a number of times per day equal to the wearer’s Psyche modifier.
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