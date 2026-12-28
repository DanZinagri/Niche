---
share: false
prerequisite: Giant's Grip, Weapon Master 10th
tags:
  - Weapon-Master
  - Weapon-Master-Talents
description: The Weapon Master may treat all weapons as one category lighter for the purposes of their interaction with feats, abilities, and how they may be wielded (Two-Handed to One-Hand, and One-Handed to Light). If wielding light weapons with this ability the Weapon Master instead may add 1/2 of his Agility score to attacks with this weapon in addition to what is already added, even if he already adds his Agility modifier to his damage rolls, or if it would normally gain no modifier to damage.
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
