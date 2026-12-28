---
name: Endless Potion Decanter IV
share: TRUE
cost: 324000
bcb: 19
weight: 5
tags: ['Magic-Items','Slotless-Magic']
effect: An endless potion decanter allows a creature to pour a single dose of a potion into the flask. Once in the flask the flask will continue to replicate the potion after it has been consumed. The decanter once emptied will refill itself after one hour has passed, allowing for the potion to be consumed or emptied again. Once emptied, if a new potion is input into the flask the decanter will attune to the new potion and begin producing it instead of the previous.  Decanters come in multiple tiers, which determine the rarity of potion the decanter can reproduce; the decanter will replicate any rank of potion as long as the minimum rarity it is reproducing is valid. A Tier 4 potion decanter can produce up to a maximum rarity of exceptional potions.  Non-potion liquids can be stored, but otherwise are not replicated by the decanter, and will stop the decanter from producing liquid until the foreign substance is removed.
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