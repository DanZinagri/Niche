---
name: Alcohol
share: true
type: Ingested
onset_time: 1 minute
onset_effect: 1 Focus damage, -1 Physical(agi) saves
duration: 1 hour
dc: 10
save_type: Resilience
price: Varies
tags:
  - Drugs
effect: DR 1/- to nonlethal damage (stacking), +2 alchemical bonus to saves vs. fear and pain
side_effects: Fatigued, Exhausted on 1 degree of failure, Asleep for 1d4 hours on 2 degrees of failure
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
