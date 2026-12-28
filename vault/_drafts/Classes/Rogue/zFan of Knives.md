---
name: Fan of Knives
share: false
prerequisite: 
tags:
  - Rogue
description: The rogue may spend 1 stamina as a 4 AP action to make a ranged attack with a thrown keyword weapon against each creature within the first range increment of the thrown weapon, drawing the weapons as part of this action. The rogue may throw any number of weapons with this ability but may not target the same creature twice with this use. The rogue may use the same thrown weapon if he has a way to retrieve the weapon between each throw (such as the Ricochet Throw feat). For every 10 levels the rogue possesses, the rogue may target creatures within an additional range increment, this cannot exceed the maximum range increments of the thrown weapon.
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