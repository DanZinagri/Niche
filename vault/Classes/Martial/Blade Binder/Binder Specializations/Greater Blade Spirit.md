---
name: Greater Blade Spirit
share: true
prerequisite: Blade Spirit Specialization, Blade Binder 15th
tags: ['Binder-Specialization', 'Blade-Binder']
description: You may spend 2 ki points as a 3 AP  action to cause an existing blade spirit companion to become empowered. For 1 minute the companion gains a bonus to attacks equal to five times the blade binder’s Psyche modifier (to a maximum of +5 per 4 blade binder levels), as well as an enhancement bonus to all its physical attributes equal to any enhancement bonus his summoned equipment possesses.  
special: The binder may activate this ability as part of assuming direct control if he possesses the Improved Blade Spirit specailization.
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