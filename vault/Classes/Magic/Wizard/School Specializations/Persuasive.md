---
name: Persuasive
share: false
prerequisite: Enhancement
tags: ['School-Specialization', 'Wizard']
description: You may roll a bluff check against a creature’s sense motive when casting an enchantment spell upon a creature. On a success the creature is not immediately aware you have cast an enchantment spell upon them, though this does not prevent any doubt or confusion from a creature when the enchantment spell ends.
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