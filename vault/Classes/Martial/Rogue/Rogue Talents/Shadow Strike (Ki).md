---
name: Shadow Strike (Ki)
share: 
prerequisite: Sneak Attack, Rogue 6th
tags:
  - Rogue-Talent
  - Rogue
description: You may infuse your attacks with the void for 1 round per 2 rogue levels as a reaction for 1 stamina. While infused your attacks are capable of dealing full damage against incorporeal creatures. Against non-incorporeal creatures your sneak attacks make an additional Resilience(End) save attack. A successful save attack causes the target to become fatigued for 1d4 rounds. This penalty lasts for an additional round for every 5 levels of rogue you possess.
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
