---
share: false
prerequisite: Fighter 9th, Weapon Training
tags: ['Fighter-Talents', 'Fighter']
description: The fighter choses reposition, grapple or dirty trick. The fighter may use his weapon with the chosen combat maneuver as long as it has a keyword chosen from his Weapon Training class feature. When using a weapon this way the fighter adds five times the enhancement bonus of that weapon, as well as his bonus to MSB from Weapon Training, to his MSB for his chosen maneuver.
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