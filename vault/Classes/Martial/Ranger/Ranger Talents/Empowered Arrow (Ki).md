---
share: false
prerequisite: Ranger 4th
tags:
  - Ranger-Hunter-Training
  - Ranger
description: The ranger may spend 1 stamina as a 1 AP action to imbue his currently wielded weapon with elemental energies. The attacks with this weapon deal an additional 1d6 nature damage for a number of rounds equal to the ranger’s Focus modifier. If the ranger has other elemental affinity talents he may instead deal damage of that type instead of nature damage, choosing the type when he starts using this ability.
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
