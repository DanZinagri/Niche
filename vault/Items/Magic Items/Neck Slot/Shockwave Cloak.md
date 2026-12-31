---
name: Shockwave Cloak
share: TRUE
cost: 4800
bcb: 5
weight: 5
tags: ['Magic-Items','Neck-Slot-Magic']
effect: The wearer of this cloak may spend a reaction when grappled to attempt a bull rush reposition maneuver against the foe using the wearer’s Psyche modifier in place of their strength and twice their hit dice in place of their rank bonus in Melee. This maneuver does not provoke attacks of opportunity. If successful the grapple immediately ends as the foe is pushed away from the wearer from the bull rush. This may be activated a number of times per day equal to the wearer’s Psyche modifier (minimum 1).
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