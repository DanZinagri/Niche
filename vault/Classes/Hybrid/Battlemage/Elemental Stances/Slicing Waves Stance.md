---
share: false
stance: Precision Stance
tags: ['Battlemage','Elemental-Stances']
affinity: Water (Essence) Affinity
description: At 3rd level while in slicing waves stance, the battlemage ignores 1 point of natural armor a creature possesses when making an attack against a creature’s AC. This bonus improves by an additional 1 at 6th level and every 6 levels of battlemage he possesses thereafter.<br><br>At 8th level while in slicing waves stance, the battlemage ignores a number of points of damage reduction, or elemental damage reduction from resist equal to half his casting ability modifier.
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