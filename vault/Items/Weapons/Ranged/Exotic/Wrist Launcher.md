---
name: Wrist Launcher
share: TRUE
cost: 200 gp
weight: 1 lb
damage: 1d4
critical: 20% / +1d4
type: P
range: 100/200 ft
dodge_reduction: 10
armor_penetration: 1
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Exotic-Weapon']
special: Free Action; Lightweight, Concealed, Attached
keywords: Crossbow,  Projectile, Trigger, Wood
shield_bonus: 
shield_rating: 
additona_effects: A wrist launcher allows a sleight of hand check to be concealed after a shot with an additional +10 bonus, and counts as a hand crossbow. A wrist launcher takes no penalty firing with one hand. A wrist launcher uses darts rather than normal crossbow bolts as ammunition.
description: 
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