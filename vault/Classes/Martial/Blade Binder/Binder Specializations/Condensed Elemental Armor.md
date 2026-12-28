---
name: Condensed Elemental Armor
share: true
prerequisite: Condensed Elemental Blade, Summon Armor, Blade Binder 13th
tags: ['Binder-Specialization', 'Blade-Binder']
description: The blade binder learns to create his armor out of the same condensed elemental energies, using it to create a more flexible form of armor that both protects and helps push his abilities even further. The blade binder may spend 2 ki points to summon a new set of armor of a type he is proficient in, or transform his existing armor into the condensed elemental form. While wearing the condensed elemental armor the blade binder gains an enhancement bonus to his Strength and Agility equal to 1 + the enhancement bonus of his summoned armor, as well as a +10 enhancement bonus to his speed plus an additional 5 per +1 enhancement bonus of his armor. In addition the blade binder gains Resist equal to the armor’s enhancement bonus against his chosen element.  The armor lasts 1 round per blade binder level before the armor dissipates turning into normal armor of its summoned type. The blade binder must wait 8 hours before using this ability again. The binder may not use this ability while fatigued.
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