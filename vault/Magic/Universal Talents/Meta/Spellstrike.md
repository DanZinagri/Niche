---
fileClass:
  - Talent
prerequisite: 
share: true
keyword: 
tags:
  - Meta-Talent
  - Magic-Talent
benefit: When casting a spell you may deliver it through a single weapon attack. When using this talent make a single weapon attack, if the  target is struck by the attack, it is also affected by the spell. This may only be used with spells that target a single creature, or have the option to target a single creature, for their effect. This uses the attack type of the weapon rather than the spell’s such as going against normal AC instead of Touch AC if the utilized weapon would not target Touch. If the spell calls for a save attack you must still make a save attack as normal to determine the effect of the spell in addition to the melee attack. Any damage from this ability is treated as extra damage on the weapon and is not multiplied on a critical hit from the weapon. Spells cast this way do not provoke attacks of opportunity, unless the weapon attack would normally provoke.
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