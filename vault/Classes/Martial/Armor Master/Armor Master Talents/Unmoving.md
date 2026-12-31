---
share: false
prerequisite: Armor Master 4th
tags:
  - Armor-Master
  - Armor-Master-Talents
description: Select one maneuver (except sunder). Whether using his armor as leverage against a grappling foe or using its weight to help him stop a trip, a Armor Master can use his armor to protect him from the chosen combat maneuver. While wearing armor or wielding a shield, the Armor Master gains a bonus to his saves against the chosen combat maneuver. The bonus is +5 if he’s wearing light armor and +10 if he’s wearing heavy armor. This bonus increases by 10 at 10th level. This talent may be selected more than once, each time selecting a new maneuver.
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
