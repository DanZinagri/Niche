---
fileClass:
  - Talent
prerequisite: Air(Essence) Affinity
share: true
keyword: Air
tags:
  - Magic-Talent
  - Alter-Talents
benefit: "You may add the following traits:<ul><li>Dodge: The target gains a +2 dodge bonus to AC.</li></li>Initiative: The target gains quickened reactions, granting a +4 competence bonus to initiative.</li><li>Lunge: Choose one natural attack the target possesses. Once per round when making an attack you may treat your reach as double with that natural weapon with a +2 bonus to its attack roll.</li><li>Leaping Attack: As a 4 AP action, the target may jump, making a single attack action at any point during the leap. It does not provoke an attack of opportunity for leaving a threatened square. At 5th BCB you may instead use this ability as a focused attack action movement made as part of this jump counts against your movement for the round. At 10th BCB you may instead use this ability as an attack action instead of a focused attack action.</li><li>Pounce: The target may make a full-attack after a charge. Granting this trait costs an additional spell point.</li></ul>"
special:
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags','FileClass']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```
