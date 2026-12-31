---
fileClass:
  - Ability
share: true
title: "Cleave"
tags:
  - Combat-Ability
cost: "2 AP"
uses: "Main-hand attack"
prerequisite: "Strength 13, 2 ranks in Melee"
description: "Make a single melee attack against a foe within reach. If you hit, you deal damage normally and can make a bonus attack against another foe within reach. The bonus attack must be made with the same weapon as the first, and cannot be against the same target. If you have at least 3 MP remaining, you may Shift between the two attacks to bring a second target within reach.<br><br>You take a -10 penalty to all defenses until the start of your next turn."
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
