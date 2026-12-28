---
share: false
tags:
  - Fighter-Armor-Focus
  - Fighter
description: A fighter may treat his AC bonus from his armor 1 higher for the purposes of how much damage he may redirect to his armor from an attack. In addition he may treat up to 1 point of precision damage as normal damage for the purpose of determining what damage his armor may redirect. Every four levels after 3rd increases these bonuses by an additional 1. When selecting this ability, the fighter chooses light or heavy armor for which this ability applies to.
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