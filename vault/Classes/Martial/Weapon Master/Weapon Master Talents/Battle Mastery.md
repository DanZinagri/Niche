---
share: false
prerequisite: Weapon Master 5th, Battle Focus talent
tags:
  - Weapon-Master
  - Weapon-Master-Talents
description: Once per day when the Weapon Master would enter Battle Focus he may instead choose to enter a state of Battle Mastery. This Battle Mastery is treated as Battle Focus for the purposes of feats and abilities that require Battle Focus and lasts the same duration as Battle Focus. The Weapon Master treats his fighter levels as 10 higher for the purposes of determining the power of his fighter talents with battle focus as a prerequisites. In addition the Weapon Master adds half his MPB to all damage rolls he makes while in Battle Mastery.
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