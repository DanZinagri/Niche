---
name: Boreal Scarf
share: TRUE
cost: 8500
bcb: 7
weight: 1
tags: ['Magic-Items','Neck-Slot-Magic']
effect: This magical scarf when worn around the neck allows the wearer to treat the temperature as one tier less severe when within cold environments. In addition as a 2 AP action the wearer may call upon the scarf’s magic to grant them Resist 2 Cold for 1 minute; the wearer may use this ability a number of times per day equal to their Psyche modifier (minimum 1).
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