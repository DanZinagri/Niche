---
fileClass:
  - Ability
share: true
title: "Forceful Stride"
tags:
  - Combat-Ability
cost: "2 AP"
uses: "Main-hand attack"
prerequisite: "Improved Unarmed Strike"
description: "You may move up to half your speed and make an attack with an unarmed strike. If successful, instead of the normal damage, you deal damage equal to a quarter of your rank bonus in Melee plus your Strength modifier."
special: "If you have the Stamina feature, you may spend 1 stamina to move up to your speed rather than half your speed as part of this ability."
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
