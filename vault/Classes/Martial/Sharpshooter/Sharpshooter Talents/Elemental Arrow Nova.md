---
share: false
prerequisite: Empowered Arrow, Sharpshooter talent
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: Whenever wielding a weapon under the effects of Empowered Arrow the Sharpshooter may choose to make a single attack as a 3 AP action. If the attack hits, the elemental damage from his Empowered Arrow ability is applied to all creatures within 5 feet + 5 feet per 2 Sharpshooter levels of the creature he confirmed the critical on; making a Physical(Agi) save attack against all creatures in the area. A failed save attack deals half damage. Upon using this ability the effects of the Elemental Arrow immediately ends.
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