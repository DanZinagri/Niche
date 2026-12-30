---
share: false
stance: Reckless Stance
tags: ['Battlemage','Elemental-Stances']
affinity: Air (Essence) Affinity
description: At 3rd level while in lightning strikes stance, when making a focused attack action, the battlemage may choose to take a -10 penalty on all attacks until the start of his next turn to make a single bonus attack.<br><br>At 8th level while in lightning strikes stance, the battlemage treats any dodge bonuses a creature possesses as 10 lower. For every 6 levels after 8th the battlemage possesses he may treat the creature's dodge bonuses as an additional 5 lower.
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