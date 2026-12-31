---
fileClass:
  - Talent
prerequisite: Nature(Essence) Affinity
share: true
keyword: Nature
tags:
  - Magic-Talent
  - Alter-Talents
benefit: "You may add the following traits:<br><br>- Razor Claws: Choose one type of natural attack that does piercing or slashing damage (bite, claw, etc.). This type of natural attack deals 1 point of bleed damage + 1 per 5 BCB.<br>- Spines: The target grows spines, quills, or thorns. These may be treated as armor spikes of their size (1d6 Medium, 1d4 Small, critical 10% adding one set of damage dice, piercing) but may be enhanced as natural weapons and may be wielded as a natural weapon if beneficial.<br>- Spine Throw: The target may launch spines as a thrown weapon (1d6 Medium, 1d4 Small, critical 10% adding one set of damage dice, piercing) with a range increment of 20 feet. The target may draw the spines as a free action and throw them as a normal manufactured weapon. Launched spines regenerate at the end of the target’s turn. (Requires spines)"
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