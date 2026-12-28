---
name: Hired Muscle
share: false
tags:
  - Rogue-Niche
  - Rogue
associated_Skill: Intimidate
description: You have worked as a hired goon to both attack and intimidate those who would cause trouble for your boss, through this you have learned how to be even more aggressive in your dealings. The rogue reduces the AP cost to intimidate a foe by 1 (minimum 1). In addition the rogue treats herself as one size category larger for the purposes of determining any bonuses of penalties related to intimidating a target.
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