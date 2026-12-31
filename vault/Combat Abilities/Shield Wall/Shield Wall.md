---
fileClass:
  - Ability
share: true
title: "Shield Wall"
tags:
  - Combat-Ability
cost: "2 AP"
uses: "Neither attack"
prerequisite: 
description: "You may use a Light or Heavy shield to grant yourself partial cover, or a tower shield to grant total cover, until the beginning of your next turn. When using a shield in this way, you choose one edge of your space and treat that edge as a wall for the purposes of determining if you would be granted cover from incoming ranged attacks and area of effect spells; this does not protect from targeted ranged or melee spells. You cannot use this cover to make a Stealth check to hide. You may not make attacks with a shield when it is used in this way, but you may make an attack with the shield before taking this action."
special: "You may spend 1 stamina to reduce the AP cost of this ability by 1.<br><br>If you are wielding two light, two heavy, or a light and a heavy shield you may spend an additional AP to instead use both shields as part of this ability to grant total cover on a single edge of your space, rather than partial cover on two different edges of your space."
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
