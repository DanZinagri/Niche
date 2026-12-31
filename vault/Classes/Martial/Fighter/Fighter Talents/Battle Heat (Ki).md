---
share: false
prerequisite: Battle Focus talent, Battle Stance talent
tags: ['Fighter-Talents', 'Fighter']
description: When in Battle Focus and Battle Stance, your focus causes the world to warp slightly. Creatures who begin their turn adjacent to you take 1 fire damage plus an additional 1 fire damage per 4 fighter levels you possess. You may spend 1 stamina as a reaction to channel this heat into your attacks causing them to deal an additional 1d6 + half your rank bonus in Melee fire damage until the beginning of your next turn. You may spend 2 stamina to grant this bonus to both the weapons you’re wielding. This additional damage is not multiplied on a crit.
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