---
share: false
stance: Whirlwind Stance
tags: ['Battlemage','Elemental-Stances']
affinity: Air (Essence) Affinity
description: At 3rd level while in rushing winds stance, the battlemage treats his land speed as 10 feet faster, + an additional 5 feet for every 5 battlemage levels he possesses. In addition, while in rushing winds stance the battlemage may cross gaps equal to his bonus to movement from this ability without falling in or needing to make acrobatics checks. The battlemage must make an athletics check to jump or risk falling in if the distance of the gap is greater than this bonus.<br><br>At 8th level while in a rushing winds stance, the battlemage runs at such great speeds the wind becomes a force of destruction around him. When making the charge or run action the battlemage may choose to damage any creatures he is adjacent to during this movement, by dealing a number of points of slashing damage equal to his casting ability modifier. In addition the battlemage may treat the size of any weapon he wields at the end of a charge as one size category larger for the purposes of determining the damage he deals with that weapon.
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