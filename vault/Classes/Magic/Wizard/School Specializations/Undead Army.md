---
name: Undead Army
share: false
prerequisite: Necromancy
tags: ['School-Specialization', 'Wizard']
description: Undead you raise gain 1 additional hit dice added to them when determining their power; this additional hit dice does not count against your animate dead limit. This ability may be applied to undead you have already created before gaining this school specialization.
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