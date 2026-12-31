---
share: false
prerequisite: Vital Strike, Weapon Master 10th
tags:
  - Weapon-Master
  - Weapon-Master-Talents
description: When using Vital Strike the Weapon Master may add the bonuses from his Weapon Training, if they would be applicable to the weapon, an additional time to the attack, plus an additional time per additional AP spend on the Vital Strike. In addition, the Weapon Master may spend 1 stamina to roll twice and take the better result on attacks made as part of the Vital Strike.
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
