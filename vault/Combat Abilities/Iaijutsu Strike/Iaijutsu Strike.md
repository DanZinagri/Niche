---
fileClass:
  - Ability
share: true
title: "Iaijutsu Strike"
tags:
  - Combat-Ability
cost: "2 AP"
uses: "Main-hand attack"
prerequisite: "Quick Draw"
description: "Make a single melee attack with a sheathed weapon which deals an additional 1d4 precision damage. The precision damage increases by an additional 1d4 for every 8 ranks in Melee you possess. By spending an additional 1 AP, you may improve the additional precision damage die by one step (1d4 to 1d6, 1d6 to 1d8, 1d8 to 1d10, etc.)."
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
