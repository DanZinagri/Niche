---
name: Leaping Attack
share: false
prerequisite: Aerialist specialization, Rogue 13th
tags:
  - Rogue
description: The rogue may spend 1 stamina as a 4 AP action to make a leaping attack at a creature. The rogue makes an Athletics check against a single creature’s Physical(Str) save; treating this as a maneuver for the purposes of bonuses or penalties to their save. If successful the rogue may make a single attack and treat the attack as if she had used a charge against the creature, and dealing sneak attack damage against the target on a successful hit. For every degree of success the creature’s CMD you improve the damage die of this sneak attack by one step (usually 1d6 to 1d8, 1d8 to 1d10).<br><br>If the rogue is not adjacent to the target she may use her Athletics check made as part of this ability to perform a jump to the target, treating this as a jump made as part of a charge. For every 10 feet of distance jumped as part of this the rogue adds an additional +1 to the attack roll to the leaping strike at the end (to a maximum bonus equal to half the rogue’s level). If her jump fails to reach the target this ability automatically fails and the rogue’s movement ends.<br><br>If the rogue using this ability would be subject to fall damage, such as from jumping too high or leaping from a higher surface as part of this ability, the rogue treats the fall as 10 feet plus an additional 10 feet per 3 rogue levels shorter on a successful attack. In addition all fall damage even if it was negated is added to the damage of this attack. If the rogue fails her attack she takes fall damage as normal.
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