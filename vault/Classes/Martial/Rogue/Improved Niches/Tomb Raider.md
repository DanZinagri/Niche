---
name: Defensive Roll
share: false
prerequisite: Dungeoneer Niche
tags:
  - Rogue
  - Improved-Niches
description: |-
  The rogue has learned to both act more carefully around the traps and hazards in dungeons, but also act more deftly should one be triggered. The rogue doubles the dodge bonus from her bonus from her Nose For Danger class feature against traps and may also apply this bonus to any saving throws from any traps or hazards encountered. This does not apply against effects originating from creatures unless it would leave a lingering hazard that would require a save, such spikes or a pit of acid.

  In addition the rogue has learned to roll with a potentially lethal blow to take less damage from it than she otherwise would. The rogue may spend 1 stamina when she would be reduced to 0 or fewer hit points by damage in combat (from a weapon or other blow, not a spell or special ability), the rogue can attempt to roll with the damage. To use this ability, the rogue must attempt a Physical(Agi) saving throw against a DC of 10 + the amount of hit points the attack would have reduced you below 0. If the save succeeds, she takes only half damage from the attack; if it fails, she takes damage as normal. She must be aware of the attack and able to react to it in order to execute her defensive roll, and if she is Flat-Footed she can’t use this ability. The rogue’s evasion ability does not apply to this ability.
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