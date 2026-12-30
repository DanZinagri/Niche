---
share: false
prerequisite: Armor Focus (Armored Fortress)
tags:
  - Fighter-Talents
  - Fighter
description: When the fighter rolls initiative he may spend a point of stamina to be able to Dodge even while Flat-Footed until he acts for the first time in combat. If the fighter later gains a different ability that allows him to become immune to being flat-footed he may instead use this ability to Block touch attacks until he acts for the first time in combat.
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
