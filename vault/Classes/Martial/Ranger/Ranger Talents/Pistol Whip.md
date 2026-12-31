---
share: false
prerequisite: Ranger 4th
tags:
  - Ranger-Hunter-Training
  - Ranger
description: The ranger’s melee attacks with his ranged weapons are no longer considered improvised and deals damage equal to the weapon's damage dice; though the damage type changes to bludgeoning when used as a melee weapon and has a Critical Chance of 10%, adding one set of its damage dice. This only applies to ranged weapons being used as improvised melee weapons and not combination weapons with both a ranged and melee component.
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