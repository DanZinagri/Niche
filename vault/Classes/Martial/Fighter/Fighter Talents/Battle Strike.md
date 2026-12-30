---
share: false
prerequisite: Battle Focus talent
tags: ['Fighter-Talents', 'Fighter']
description: When making a focused attack the fighter may choose to gain a bonus to your damage roll, and five times as much to your attack, equal to the number of Fighter Talents you possess with Battle Focus as a prerequisite; and this bonus to damage may be multiplied on a critical hit. Your Battle Focus immediately ends as soon as this attack resolves, as well as any other benefits you would have for being in Battle Focus. At 5th level and every 5 levels thereafter this ability deals an additional 1 point of damage per talent you possess with battle focus as a prerequisite.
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