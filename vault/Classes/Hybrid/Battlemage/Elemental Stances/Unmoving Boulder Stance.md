---
share: false
stance: Defensive Stance
tags: ['Battlemage','Elemental-Stances']
affinity: Earth (Water-Anima) Affinity
description: At 3rd level while in unmoving boulder stance the battlemage may add his casting ability modifier to MSB(Str) when resisting maneuvers while in this stance.<br><br>At 8th level while in unmoving boulder stance the battlemage is not denied his dodge bonus to AC from fighting defensively or total defense if flat footed or if a creature successfully feints him; though other dodge bonuses or agility modifier is still lost.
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