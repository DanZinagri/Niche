---
name: Improved Telekinetic Equipment
share: true
prerequisite: Telekinetic Equipment Specialization, Blade Binder 8th
tags: ['Binder-Specialization', 'Blade-Binder']
description: In addition when taking the full attack action with his telekinetic equipment he may make one additional attack at his highest base attack bonus.
special: If the blade binder is using Telekinetic Orbit, he gains a number of additional reactions per round equal to his Psyche modifier, but these additional reactions may only be spent on attacks of opportunity for weapons within his orbit.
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