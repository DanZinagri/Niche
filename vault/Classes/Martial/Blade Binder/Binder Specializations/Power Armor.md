---
name: Power Armor
share: true
prerequisite: 
tags: ['Binder-Specialization', 'Blade-Binder']
description: The blade binder gains an enhancement bonus to all strength and Agility based skill checks, as well as to MSB when performing or resisting reposition or grapple combat maneuvers, equal to five times his summoned armor’s enhancement bonus. In addition the blade binder adds half his armor’s strength rating value to all damage rolls with melee weapons; at 8th level the binder instead adds all of his armor's strength rating; this does not apply to the strength rating increases for lacking proficiency in an armor.
special: 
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