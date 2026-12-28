---
name: Signet of Garments
share: TRUE
cost: 1500
bcb: 4
weight: 0.5
tags: ['Magic-Items','Hand-Slot-Magic']
effect: The wearer of this signet can call upon it as a 3 AP action to reshape their current garments to fit whatever style or wear they wish it to take on. This effect is an illusion maintained by the signet, and once the signet is removed or the clothing is removed it will return to its original state.<br><br>A number of times per day equal to the wearer’s Psyche modifier (minimum 1), they may utilized the signent to reduce the time required to create a disguise as if they had rolled minimum on the time required to create a disguise (usually 1d4*10 minutes becomes 10 minutes.).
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