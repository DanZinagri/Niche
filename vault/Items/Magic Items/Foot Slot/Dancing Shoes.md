---
name: Dancing Shoes
share: TRUE
cost: 3000
bcb: 5
weight: 1
tags: ['Magic-Items','Foot-Slot-Magic']
effect: The wearer of these shoes may a number of times per day equal to their Psyche modifier (minimum 1) activate these boots to gain temporary benefits. For 1 minute after activated the wearer gains a +10 competence bonus to Perform(Dance) checks.<br><br>In addition the wearer of these shoes may increase the distance moved by an additional 5 feet when taking a 5 foot step, but doing so reduces the duration of the effect of these shoes by 1 round. The wearer of these shoes gains an additional +1 dodge bonus to AC until the start of their next turn anytime they choose to move this additional distance with a 5 foot step.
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