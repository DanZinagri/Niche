---
name: Shortbow, Composite
share: TRUE
cost: 120 gp
weight: 2 lb
damage: 1d6
critical: 20% / +1d6
type: P
range: 120/240 ft
dodge_reduction: 15
category: 
capacity: 1
tags: ['Weapons', 'Ranged', 'Martial-Weapon']
special: Free
keywords: Projectile, Bow, Wood
shield_bonus: 
shield_rating: 
additona_effects: 
description: This weapon adds 1.5x the Strength bonus of other bows to damage (maximum +7 instead of +5). A composite shortbow requires a 13 strength to wield or you take a -10 penalty on all attacks with it.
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