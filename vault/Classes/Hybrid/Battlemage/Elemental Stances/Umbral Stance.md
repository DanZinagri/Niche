---
share: false
stance: Blind Warrior Stance
tags: ['Battlemage','Elemental-Stances']
affinity: Void (Air-Anima) Affinity
description: At 3rd level while in umbral stance, the battlemage reduces the light level in his square, and all adjacent squares, by 1 step. While the battlemage is within dim or lower light he gains a +1 morale bonus to all saving throws. For every 6 levels after 3rd the battlemage reduces the light level by an additional step to a minimum of darkness.<br><br>At 8th level while in umbral stance, the battlemage’s damage rolls deal additional void damage equal to his casting ability modifier for each step below normal light level.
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