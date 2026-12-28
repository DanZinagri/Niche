---
name: Brewer’s Bane
share: true
type: Ingested
onset_time: 10 minutes
onset_effect: New save vs alcohol addiction with +4 alchemical bonus
duration: 1 hour
dc: 
save_type: Resilience
price: 1 gp
tags:
  - Drugs
effect: Sickened
side_effects: None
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