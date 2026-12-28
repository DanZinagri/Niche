---
name: Painkiller
share: true
type: Ingested
onset_time: 1 minute
onset_effect: -1 on Agility-based skills, 1 lethal damage converted to nonlethal on next 10 hits
duration: 4 hours
dc: 12
save_type: Resilience
price: 15 gp
tags:
  - Drugs
effect: +2 alchemical bonus vs pain
side_effects: -2 Resilience saves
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
