---
share: false
prerequisite: Sharpshooter 8th
tags:
  - Sharpshooter
  - Sharpshooter-Talents
description: By spending 2 stamina the Sharpshooter may perform a Sniper Shot as a 5 AP action. You may make this attack even if the target isn't flat-footed or flanked. Make a single attack against the target, on a successful attack the target must make an Endurance save. On a failure the target takes damage as normal for the sniper shot. A successful save halves the damage. A failure by two degrees instantly slays the target. The Sharpshooter may choose to make the attack nonlethal instead immediately deal an amount of nonlethal damage equal to the creature's maximum hit points.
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
