---
name: Unraveling Cloak
share: TRUE
cost: 450
bcb: 2
weight: 3
tags: ['Magic-Items','Neck-Slot-Magic']
effect: The wearer of this cloak can begin to unravel it, transforming the cloak into twine or hemp rope.<br><br>The wearer may draw up to 100 feet of twine plus an additional 20 feet per point of Psyche modifier the wearer possesses (minimum +20 feet). The wearer may instead unravel up to 50 feet of hempen rope plus an additional 5 feet per point of Psyche modifier the wearer possesses (minimum +5 feet). Once this maximum has been reached the cloak becomes inert for 24 hours before regenerating and becoming capable of unraveling again.<br><br>A creature may only unravel 30 feet of twine or 10 feet of rope per round as a 3 AP action.<br><br>Twine and rope created with this cloak is not permanent and disappears after 24 hours.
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