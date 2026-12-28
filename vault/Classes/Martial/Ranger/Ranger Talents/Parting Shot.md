---
name: Parting Shot (Ex)
share: false
prerequisite: Ranger 4th
tags: ['Ranger-Hunter-Training', 'Ranger']
description: The ranger may spend 1 stamina as a 3 AP  action to make a single attack at his highest base attack bonus against a creature adjacent to him with a ranged weapon he is wielding. If the ranger successfully hits the target he may deal damage as normal and make a DC 10 acrobatics check. For every degree of success the ranger may move 5 feet away from the target of this attack up to a maximum distance equal to his speed. The ranger does not provoke an attack of opportunity for this movement.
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