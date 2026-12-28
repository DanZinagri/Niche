---
name: Camouflage Cloak
share: TRUE
cost: 2200
bcb: 4
weight: 4
tags: ['Magic-Items','Neck-Slot-Magic']
effect: This magical cloak allows the wearer to blend in with their surroundings. As a 2 AP action the wearer of this cloak can cause the cloak to take on the appearance of its surroundings granting a circumstance bonus to stealth equal to the wearer’s Psyche modifier (minimum 2) while the wearer does not move any distance during their turn. This bonus is reduced by half if the wearer moves any distance during their turn.<br><br>The cloak retains this appearance until it is set to take on the appearance of new surroundings; and thus provides no benefit to stealth when within the incorrect environment.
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