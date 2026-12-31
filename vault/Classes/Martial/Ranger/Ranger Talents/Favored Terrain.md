---
share: false
prerequisite: 
tags:
  - Ranger-Hunter-Training
  - Ranger
description: When selecting this hunter training the ranger may select a type of terrain from the list of terain types.<br><br>The ranger gains a +2 bonus on initiative checks and Endurance saves, and a +10 bonus on Knowledge (region), Perception, Stealth, and Survival skill checks, when he is in this terrain. A ranger traveling through his favored terrain normally leaves no trail and cannot be tracked (though he may leave a trail if he so chooses). If a specific terrain falls into more than one category of favored terrain, the ranger’s bonuses do not stack; he simply uses whichever bonus is higher.<br><br>This hunter training may be selected more than once, each time selecting a new type of terrain.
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
