---
share: false
prerequisite: Eldritch Blade combat style
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: If the eldritch knight selected a ranged projectile weapon as her implement she no longer needs to supply it with ammunition as the weapon forms ammunition of pure force. The weapon must still be reloaded as normal, with the action of reloading causing the ammunition to form in the weapon. In addition these force arrows cause the weapon to deal damage as if it was one size category larger; but otherwise deal damage of the same type as the weapon normally would.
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
