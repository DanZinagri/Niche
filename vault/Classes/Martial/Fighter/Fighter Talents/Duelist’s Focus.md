---
share: false
prerequisite: Weapon Training(Dueling)
tags: ['Fighter-Talents', 'Fighter']
description: Your focus as a duelist makes you more difficult to trick. You add five times your weapon training bonus (maximum +30) to your Sense Motive checks against a foe’s attempt to use feint on you while wielding a weapon with the dueling keyword.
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