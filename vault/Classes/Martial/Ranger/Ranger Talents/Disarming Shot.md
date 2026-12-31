---
name: Disarming Shot (Ex)
share: false
prerequisite: Ranger 4th
tags: ['Ranger-Hunter-Training', 'Ranger']
description: The ranger may attempt a disarm attempt with a bow or trigger keyword ranged weapon attack at a -10 penalty against a weapon the creature is currently holding. If successful the weapon drops into a square of the ranger’s choice within 10 feet of the creature hit plus an additional 5 feet per two degrees of success on the maneuver. if the ranger is in the chosen square they may choose to catch the weapon instead of letting it fall to the ground.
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