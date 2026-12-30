---
share: false
prerequisite: Eldritch Jaunt, Eldritch Knight 3rd
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: The Eldritch Knight may increase the Mystic Pool cost by 1 to use her Eldritch Jaunt as a reaction when a creature makes an attack against them, teleporting to a space adjacent to the attacking creature, only if the attacking creature would be within range of their Eldritch Jaunt. The Eldritch Knight gains a dodge bonus equal to five times her CAM against the triggering attack.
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
