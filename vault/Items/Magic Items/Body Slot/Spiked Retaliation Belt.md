---
name: Spiked Retaliation Belt
share: TRUE
cost: 4500
bcb: 6
weight: 8
tags: ['Magic-Items','Body-Slot-Magic']
effect: This belt is made of interlocking metal segments with an entirely smooth appearance. Whenever a creature successfully grapples (or maintains a grapple) the belt springs to life and deploys several sharp spikes outward from the wearer. These spikes damage the creature grappling the wearer for 1d6 piercing damage.<br><br>A number of times per day equal to the wearer’s Psyche modifier the wearer can begin to cause the belt and spikes to shift and move as a 2 AP action. This causes the belt to immediately deal 1d6 piercing damage to any creature currently grappling them; the next attempt the wearer makes to escape the grapple before the end of their next turn after using this ability gains a +10 circumstance bonus to their roll.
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