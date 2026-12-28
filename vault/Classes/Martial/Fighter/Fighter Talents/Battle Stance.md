---
share: false
prerequisite: Battle Focus talent
tags: ['Fighter-Talents', 'Fighter']
description: When in Battle Focus you gain access to a new type of stance known as a “Battle Stance”. This is treated as a stance feat for the purposes of maintaining this Battle Stance and other stance feats. While in Battle Stance you cause all squares adjacent to you to be treated as difficult terrain by foes. You may spend 1 stamina during your turn as a 2 AP action to double this area of difficult terrain.<br><br>As long as the fighter remains in combat he gains 1 round at the start of each turn to the duration of his battle focus while he is in Battle Stance and in Battle Focus.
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