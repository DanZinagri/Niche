---
name: Warrior’s Blindfold
share: TRUE
cost: 20000
bcb: 9
weight: 0.5
tags: ['Magic-Items','Head-Slot-Magic']
effect: This blindfold may be worn as a headband granting no benefits. As a reaction the wearer may pull the blindfold down granting themselves the blinded condition while worn in this way; and must spend a 2 AP action to return it to its original position. The wearer of this blindfold when blindfolded gains a +20 insight bonus to non-sight based perception checks (such as sound and touch).<br><br>If the wearer of this blindfold is in blind warrior stance and is currently blindfolded by this item, they may add 3+ their Psyche modifier (minimum 5) as a reaction to the result of a percentile roll against concealment when determining if they would hit.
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