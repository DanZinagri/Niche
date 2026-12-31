---
name: Flying Broom
share: TRUE
cost: 8400
bcb: 7
weight: 4
tags: ['Magic-Items','Slotless-Magic']
effect: An item commonly associated with that of witches, a flying broom is enchanted to allow for flight. A creature riding upon a flying broom is treated as if affected by the overland flight ritual while riding upon it, requiring a 4 AP action to fly each round. A creature must have at least one hand gripping a flying broom, or must make a ride check (difficulty -10) to avoid falling off. The rider may choose to add their Psyche modifier in place of their Dexterity for this ride check. A flying broom can only support one medium sized creature, but may support a creature of one size category larger at a +50% increase to the cost per size increase.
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