---
name: Improved Offensive Summon
share: true
prerequisite: Offensive Summon, Blade Binder 8th
tags: ['Binder-Specialization', 'Blade-Binder']
description: The blade binder may spend additional AP when using the Offensive Summon ability to make a focused attack with additional attacks. When using this ability the binder summons as many weapons up to the maximum he may make as part of the attack, but only pays the material cost of the summoning for the first weapon summoned this way. Additional weapons summoned after the first immediately disappear after the attack resolves.
special: 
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