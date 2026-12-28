---
share: false
prerequisite: Piercing Shot talent, Ranger 6th
tags:
  - Ranger-Hunter-Training
  - Ranger
description: The ranger’s may choose to spend 1 stamina as a reaction when making an attack to allow the attack to benefit from piercing shot even if it does not slay the creature; in addition when using piercing shot within this way the creature begins to take bleed damage equal to the base damage of the weapon used.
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