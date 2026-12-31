---
fileClass:
  - Ability
share: true
title: "Demoralizing Display"
tags:
  - Combat-Ability
cost: "4 AP"
uses: "Neither attack"
prerequisite: 
description: "Make a single Intimidate check to demoralize all foes within 30 feet who can see you. At 10 ranks in Melee and every 10 ranks thereafter improve the range of this ability by an additional 5 feet."
special: "You may spend 1 stamina to reduce the AP cost of this ability to 2 AP."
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
