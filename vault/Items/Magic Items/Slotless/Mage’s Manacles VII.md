---
name: Mage’s Manacles VII
share: TRUE
cost: 288000
bcb: 21
weight: 1
tags: ['Magic-Items','Slotless-Magic']
effect: This pair of enchanted mithral manacles can be utilized to neutralize the casting capabilities of a spellcaster they are tied to. While placed onto a creature it prevents the usage of spells, supernatural abilities, and natural spells of that creature as if they were affected by an anti-magic field. The power of Tier 7 manacles suppress the abilities of a creature whose hit dice are greater than 20 hit dice creatures; requiring more powerful manacles to prevent casting from more powerful creatures. These manacles otherwise function as mithral manacles for the purpose of escaping them.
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