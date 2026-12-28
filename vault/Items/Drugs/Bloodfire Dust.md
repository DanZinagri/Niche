---
name: Bloodfire Dust
share: true
type: Inhaled
onset_time: []
onset_effect: 1d10 temp HP, 1 End damage
duration: 1 minute
dc: 14
save_type: Resilience(End)
price: 20 gp
tags:
  - Drugs
effect: Ignore Fatigued, reduce Exhausted to Fatigued
side_effects: 1 Str damage, 1 End damage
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
