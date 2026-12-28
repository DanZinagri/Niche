---
share: false
tags:
  - Fighter-Armor-Focus
  - Fighter
description: Whenever he is wearing light armor, he may apply his half his armor’s armor bonus (including enhancement bonuses) to his touch AC, stacking with the nimble property if the armor possesses it. At 10th level the fighter may apply his full armor bonus to his touch AC; also stacking with the bonus from nimble.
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