---
name: Dragonsnuff
share: true
type: Inhaled
onset_time: []
onset_effect: None
duration: 1 minute per HD
dc: 13 + ½ HD
save_type: Resilience(End)
price: 20 gp per HD^2
tags:
  - Drugs
effect: Resist 1 to 1 element + 1 per 5 HD
side_effects: 1 elemental damage per round per Resist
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