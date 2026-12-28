---
name: Magic Missile (Su)
share: false
prerequisite: 
tags: ['Wizard-Studies', 'Wizard']
description: Once per round as a 3 AP action wizard may spend 1 arcane reservoir point to fire a bolt of pure arcane energy at a creature dealing 1d4 points of untyped damage. This effect has a range of 30 feet + 5 feet per SPB. The wizard need not make an attack roll as the missile unerringly seeks its target, though still needs line of effect.<br><br>For every 5 SPB the wizard possesses, the damage improves by an additional 1d4.<br><br>The wizard may add the enhancement bonus of his implement to the damage of this ability.<br><br>Due to its pure arcane form, Magic Missile is highly susceptible to spell resistance and is treated as a spell for the purposes of determining if it may affect a creature. Creatures with spell resistance treat their spell resistance as double for the purposes of determining if they would be affected by magic missile.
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