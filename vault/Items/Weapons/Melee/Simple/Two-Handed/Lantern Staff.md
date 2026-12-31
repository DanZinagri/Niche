---
share: true
cost: 15gp
weight: 9lb
damage: 1d6
critical: 10% / +1d6
type: B
range_increment:
category: Two-Handed
proficiency: Simple
special: Blocking, counterbalance, nonlethal
tags: ['Weapons','Melee', 'Two-Handed','Simple-Weapon']
keywords: Balanced, Hammer, Monastic, Wood
shield_bonus:
strength_rating:
additonal_effects: "A lantern staff deals an additional 1d4 fire damage if the lantern on it is lit. This item is otherwise treated as a quarterstaff though lacks the double property."
description: "A lantern staff is a larger stick that either has a lantern hanging from it, attached to it, or is simply a large form of a torch."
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
