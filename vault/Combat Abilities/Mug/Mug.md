---
fileClass:
  - Ability
share: true
title: "Mug"
tags:
  - Combat-Ability
cost: "2 AP"
uses: "Main-hand attack"
prerequisite: "2 ranks in Melee"
description: "Make a single melee attack. If successful, you may then attempt a Dirty Trick or Disarm maneuver as a Reaction. If the attack would have been a critical hit, you may forgo the critical hit to instead grant yourself a +20 bonus to your MSB for that maneuver."
special: "You may spend 1 stamina to reduce the AP cost of this ability by 1."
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
