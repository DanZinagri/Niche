---
name: Poisoner
share: false
tags:
  - Rogue-Niche
  - Rogue
associated_Skill: Profession(Toxicologist)
description: The rogue is adept at the use and creation of poison willing to use any tactic to achieve their goal. The poisoner gains the Poison Use skill feat as a bonus feat, if the rogue already possesses this feat or gains it later they instead gain a +10 untyped bonus on Profession(Toxicologist) checks.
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
