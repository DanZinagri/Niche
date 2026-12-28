---
share: false
stance: Power Stance
tags: ['Battlemage','Elemental-Stances']
affinity: Fire (Essnece) Affinity
description: At 3rd level while in roaring flames stance, the battlemage gains an aura of flame, dealing a number of points of fire elemental damage equal to his casting ability modifier to creatures who begin their turn adjacent to the battlemage.<br><br>At 8th level while in roaring flames stance, creatures who strike the battlemage with a melee weapon are subject to a Physical(Agi) save attack (1d20 + ½ the battlemage’s SPB + his casting ability modifier). A successful save attack deals 2d6 + casting ability modifier points of fire damage to the creature.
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