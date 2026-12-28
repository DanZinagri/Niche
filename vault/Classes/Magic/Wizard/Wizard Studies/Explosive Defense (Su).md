---
name: Explosive Defense (Su)
share: false
prerequisite: Wizard 4th, Evocation Dedicated Study
tags: ['Wizard-Studies', 'Wizard']
description: When a spell you cast prevents damage (with DR or Resistance), you may spend an arcane reservoir point as a reaction to cause the attacking creature to take 1d6 points of untyped damage for every 5 points of damage prevented. The creature must be within 30 feet of you to receive damage from this effect; and doing so immediately ends the spell granting the DR or Resistance bonus.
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