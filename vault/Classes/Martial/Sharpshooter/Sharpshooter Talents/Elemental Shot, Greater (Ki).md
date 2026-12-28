---
share: false
prerequisite: Elemental Shot Sharpshooter Talent
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: When using the Empowered Arrow ability the Sharpshooter may choose to convert all physical damage dealt by his weapon to the same damage type of his Empowered Shot.<br><br>The ranger may spend 1 stamina and increase the AP cost by 1 when using the Elemental Arrow Nova slayer talent to allow all his damage to apply all of his weapon's damage to the area of the Elemental Shot not just the bonus damage from Empowered Arrow.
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