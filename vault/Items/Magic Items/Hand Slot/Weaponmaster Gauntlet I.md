---
name: Weaponmaster Gauntlet I
share: TRUE
cost: 4500
bcb: 6
weight: 4
tags: ['Magic-Items','Hand-Slot-Magic']
effect: This pair of gauntlets allow the wearer to shrink and store a wielded weapon within them as a free action. Items stored within the gauntlet have an image depicting them appear on the back of the gauntlet. The wearer can touch the desired weapon as a reaction action to call forward the desired weapon. Items are ejected from the A creature may wear a 2nd glove on the other hand to store items separately in both hands. These gauntlets can only by default store items appropriately sized for the creature though higher tier versions may allow for larger variants. gauntlets once the gauntlets are removed from the wearer.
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