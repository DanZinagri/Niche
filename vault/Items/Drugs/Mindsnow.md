---
name: Mindsnow
share: true
type: Inhaled
onset_time: 
onset_effect: 1 temp SP
duration: 2 hours
dc: 14
save_type: Resilience
price: 50 gp
tags:
  - Drugs
effect: -4 to concentration
side_effects: Recover only half SP on next long rest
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