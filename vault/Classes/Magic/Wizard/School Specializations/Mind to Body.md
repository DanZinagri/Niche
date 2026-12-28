---
name: Mind to Body
share: false
prerequisite: Polymorph, Wizard 13th
tags: ['School-Specialization', 'Wizard']
description: When casting a Polymorph spell on yourself, you may choose to temporarily exchange your Casting Ability Score (usually Intelligence or Psyche) with one of your physical ability scores (Strength, Agility, or Endurance). For the duration of the effect your attributes are altered to the new value, recalculating attack, defense, and other effects as normal.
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