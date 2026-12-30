---
name: Lantern Helm
share: TRUE
cost: 900
bcb: 3
weight: 1
tags: ['Magic-Items','Head-Slot-Magic']
effect: This helm is a favorite of cavern explorers and miners as when activated as a 2 AP action, it begins to shine light as a torch. This helm may be overloaded to cause it to shine blinding light momentarily to attempt to blind creatures in a 15 foot cone. Each creature must succeed at a Dodge with a -6 penalty or become blinded for 1d4+1 rounds, and dazzled for 1 round thereafter. A creature that succeeds by less than one degree is instead dazzled for 1 round.<br><br>This overload may only occur a number of times per day equal to the wearer’s Psyche modifier; afterwards the helm ceases to emit light for 1d6+1 rounds minus the wearer’s Psyche modifier (minimum 1).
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