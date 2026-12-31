---
fileClass:
  - Ability
share: true
title: "Sunder Body and Soul"
tags:
  - Combat-Ability
cost: "2 AP"
uses: "Main-hand attack"
prerequisite: "2 ranks in Melee"
description: "Attempt a special Sunder maneuver against a target as if sundering its natural armor. On a success, the Sunder deals half damage to the target as normal and the target takes a -10 penalty on a single saving throw of your choice; for every two degrees of success, this penalty increases by 5. You may apply this penalty to each of the target’s saves, but must make a separate attempt for each save; if you attempt to Sunder the same save again, apply only the highest penalty. When the target regains hit points (whether through magical healing or natural rest) it may reduce the penalty on all of its saves by 5; if the target returns to full hit points all penalties are fully removed."
special: 
---

```dataviewjs
const exclusions = ['Share','Tags','FileClass','Ability','Title']
const table = (fm) => {
  let text = "<table>";
  for (const [k, v] of Object.entries(fm)) {
    const key = k[0].toUpperCase() + k.substr(1).replace(/_/g, ' ');
    if (!exclusions.includes(key) && v != null) {
      text += "<tr><th>" + key + "</th><td>" + v + "</td></tr>";
    }
  }
  return text + "</table>";
}
dv.paragraph(table(dv.current().file.frontmatter))

let ability = dv.current().title
let talents = dv.pages("#Ability-Talents").where(p => p.ability == ability).sort(p => p.file.name, 'asc')
if (talents.length > 0) {
  dv.header(1, ability + " Talents")
  for (let p of talents) {
    const fm = p.file.frontmatter;
    dv.el("h2", "" + p.file.name + "");
    dv.paragraph(table(fm));
  }
}
```
