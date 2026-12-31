---
fileClass:
  - Ability
share: true
title: "Skirmisher’s Patrol"
tags:
  - Combat-Ability
cost: "4 AP"
uses: "Neither attack"
prerequisite: "6 ranks in Melee"
description: "Increase your threatened area by 5 feet, plus an additional 5 feet for every 8 ranks in Melee you possess. This increased threatened area is applied after the effects of the reach weapon special feature, and thus is not increased further by it. Until the beginning of your next turn, you may make attacks of opportunity against any creature in this threatened area that would normally provoke an attack of opportunity. You may only attack a creature within your reach, but you may move to bring a provoking creature within your reach as part of making the attack, provided that your total movement before your next turn does not exceed your base speed; this movement may provoke attacks of opportunity as normal. If you normally do not threaten nearby spaces, you do not gain a threatened area from this ability."
special: "The Shift granted by Skirmisher Stance counts against this movement limit, rather than reducing your movement before your next turn. This limitation does not apply if you possess the Improved Skirmisher Stance feat."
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
