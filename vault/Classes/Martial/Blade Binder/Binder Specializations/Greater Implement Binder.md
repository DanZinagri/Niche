---
name: Greater Implement Binder
share: true
prerequisite: Improved Implement Binder, Blade Binder 13th  
tags: ['Binder-Specialization', 'Blade-Binder']
description: The blade binder may now treat his BCB as equal to ¾ of his level in blade binder with spells cast through his implements. In addition each of his implements summon with the extra talent or extra spell special ability, which does not count against any blade improvements he may apply. The blade binder must select which special ability and granted spell or talent is applied to each implement, and once chosen cannot be changed without the re-attunement process of the implement binder ability.  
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