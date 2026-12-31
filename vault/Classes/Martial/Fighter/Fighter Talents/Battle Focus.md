---
share: false
prerequisite: 
tags: ['Fighter-Talents', 'Fighter']
description: When in battle you can attain a focused state granting you greater capabilities in battle. The first successful attack you make in a round grants you a state of Battle Focus; this state of Battle Focus lasts for one minute, and cannot be attained more than once without taking a short rest. While in Battle Focus you gain an additional +1 dodge bonus to AC, and a +1 bonus to Intelligence, Focus, and Psyche saves, improving by 1 every 6 levels of fighter you possess. In addition the fighter may spend a reaction whenever he takes damage to reduce the damage by an amount equal to his levels in fighter, but each time the fighter does he reduces the duration of battle focus by 1 round.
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
