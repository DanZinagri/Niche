---
share: true
cost: 10gp
weight: 1lb
damage: 1d4
critical: 20% / +1d4
type: S
range_increment:
category: Light
proficiency: Martial
special: Distracting, Attached
tags: ['Weapons', 'Melee', 'Light','Martial-Weapon']
keywords: Light, Blade, Monastic, Metal
shield_bonus:
strength_rating:
additonal_effects: "This weapon is only usable by races with a tail, or creatures with the mixed blood race feat with a race with a tail. When equipped races may make attacks with that tail (even if they wouldn't normally have a tail slap natural weapon), though using the statistics of the Tail Blade. Unlike a tail slap the Tail Blade is not treated as a natural weapon; and cannot use the tail slap over the Tail Blade while it is equipped."
description: "A weapon designed by tailed races. Even if the race lacks a tail slap or an otherwise prehensile tail, some races have learned to utilize momentum and swipes with their tail with the tail blade equipped as another weapon."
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