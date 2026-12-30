---
share: false
stance: Duelist Stance
tags: ['Battlemage','Elemental-Stances']
affinity: Cold (Fire Anima) Affinity
description: At 3rd level while in biting cold stance, creatures successfully struck by the battlemage with a melee weapon must succeed at a Resilience save (save penalty of three times the battlemage’s casting ability modifier + half his SPB). On a failure the creature takes a penalty to all attacks, defenses, and saving throws equal to five times the battlemage's casting ability modifier, and to MSB equal to his casting ability modifier, for 1 round. Additional applications of this effect do not stack.<br><br>At 8th level while in biting cold stances, the battlemage creates a small ice slick around themselves within an area of 5 feet + an additional 5 feet per 10 Battlemage levels. This area is treated as difficult terrain as long as the battlemage remains within this stance and creatures attempting to move through, or into, this area must make an acrobatics check against the battlemage's CMD or fall prone.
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