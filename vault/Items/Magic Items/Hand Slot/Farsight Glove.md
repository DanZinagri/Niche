---
name: Farsight Glove
share: TRUE
cost: 650
bcb: 3
weight: 2
tags: ['Magic-Items','Hand-Slot-Magic']
effect: A wearer as a reaction can create a ring with their finger and thumb and peer through it as looking through a very powerful spyglass reducing the penalties from distance on perception checks to 1/4th their usual value.<br><br>This glove only occupies a single hand slot. If a wearer buys a second and uses both hands they empower the magics of the glove to also grant the wearer a circumstance bonus to perception checks while using the gloves equal to the wearer’s Psyche modifier (minimum 1).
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