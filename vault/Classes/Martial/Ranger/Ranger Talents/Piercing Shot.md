---
share: false
prerequisite: 
tags:
  - Ranger-Hunter-Training
  - Ranger
description: Anytime a ranger’s attack with a bow or trigger keyword weapon would slay a creature or reduce them to 0 or fewer hit points the ranger may choose to have the attack continue an additional 5 feet per ranger level beyond the target to strike another creature within a line from the ranger and the original creature. The next creature hit by this is subject to the same attack roll as the first but at a -2 penalty. This attack cannot pierce a second time and cannot exceed the maximum range increment of the weapon.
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