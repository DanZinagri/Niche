---
name: Improved Implement Binder
share: true
prerequisite: Implement Binder, Blade Binder 8th
tags: ['Binder-Specialization', 'Blade-Binder']
description: The blade binder may now create an additional implement with a new affinity talent and spell that he has not already selected with Implement Binder. When summoning an implement he may now choose which of these implements he is summoning; and may have up to two implements summoned at once now, but each must have a different affinity talent and spell applied. At 10th level and every 5 levels thereafter the blade binder gains a new implement with a new affinity talent and spell; but is still limited to only two implements at a time.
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