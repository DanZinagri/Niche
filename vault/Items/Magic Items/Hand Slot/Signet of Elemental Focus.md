---
name: Signet of Elemental Focus
share: TRUE
cost: 20000
bcb: 9
weight: 0.5
tags: ['Magic-Items','Hand-Slot-Magic']
effect: A signet of elemental focus when created is attuned to a single element. When worn by a spellcaster the wearer may spend a reaction to improve the BCB of a spell they are currently casting by 2 and its save penalty by 10; if the spell being cast matches the elemental affinity of the ring. This ring cannot be applied more than once to a single spellcasting, though it may be activated multiple times within a round should the wearer perform multiple spell castings.<br><br>The wearer may utilize this ability a number of times per day equal to their Psyche modifier (minimum 2).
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
