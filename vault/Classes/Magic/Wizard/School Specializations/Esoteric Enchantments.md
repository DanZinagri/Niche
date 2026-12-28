---
name: Esoteric Enchantments
share: false
prerequisite: Enchantment, Wizard 13th
tags: ['School-Specialization', 'Wizard']
description: Your enchantment spells with mind-affecting abilities bypass any immunities to mind-effect effects, even if the creature would be immune from having a 0 intelligence. If you possess the undead mentality or construct control specializations, you gain an additional +2 to your save attack rolls against creatures of that type.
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