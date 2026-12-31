---
share: true
cost: 10gp
weight: 8lb
damage: 1d8/1d6
critical: 10% / +2d8 or +2d6
type: P/B
range_increment:
category: Two-Handed
proficiency: Simple
special: Double, Brace
tags: ['Weapons','Melee', 'Two-Handed','Simple-Weapon']
keywords: Heavy, Spear, Wood
shield_bonus:
strength_rating:
additonal_effects:
description: "A weighted spear usually features a counterweight at the other end of the spear, making it too unwieldy to throw, but allows the other end to serve as a deadly weapon."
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

