---
name: Infusion Gel
type: Active
share: true
min_rank: 1
max_rank: 10
rarity: Uncommon
complexity: Average(+0)
weight: 3 lb
tags: ['Alchemical-Items']
effect: Infusion Gel is keyed to a specific elemental damage type upon creation. This substance activates outside of a vacuum-sealed container. Infusion gel is applied as a 3 AP action that provokes an attack of opportunity. Weapons coated with infusion gel (as though it were a poison) deal additional elemental damage equal to the gel’s rank for one minute.<br><br>This gel may be applied directly to a creature either through a melee touch attack (that provokes attacks of opportunity), or as an improvised thrown weapon. Once applied, the creature takes elemental damage equal to the gel’s rank each round until the gel is scrapped off as a 3 AP action or one minute has passed.
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1);
  return obj;
})

const exclusions = ['Share','Tags']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0].replace(/_/g, ' ') + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```