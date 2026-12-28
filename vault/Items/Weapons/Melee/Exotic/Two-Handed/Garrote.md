---
share: true
cost: 3 gp
weight: 1 lb
damage: 1d6
critical: 20 / x2
type: S
range_increment: 
category: Two-Handed
proficiency: Exotic
tags: ['Weapons', 'Melee', 'Two-Handed','Exotic-Weapon']
special: Concealed. Concussive, Grapple, nonlethal, finesse
keywords: "-"
shield_bonus: 
strength_rating: 
additonal_effects: 
description: A garrote may only be used as part of a grapple. Casting gains a +10 to the DC of a concentration check to cast while grappled with a garrote. If used on an unaware foe they begin to choke and must hold their breath to avoid suffocation.<br><br>You may not use a garrote if you are not proficient.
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