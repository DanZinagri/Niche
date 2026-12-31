---
fileClass:
  - Ability
share: true
title: "Spin Shot"
tags:
  - Combat-Ability
cost: "3 AP"
uses: "Main-hand attack"
prerequisite: "Rapid Shot, 8 ranks in Ranged"
description: "When wielding a ranged or thrown weapon, you may target three creatures within the effective range of your weapon and make a single attack against each. At 12 ranks in Ranged and every 10 ranks thereafter, you may target and attack one additional creature as part of this ability. You may not target a single creature more than once. You are not required to make every attack that you are allowed."
special: "If you are also wielding a ranged or thrown weapon in an off-hand, you may have this ability also use your off-hand attack to target an additional creature and make an attack against it with the off-hand weapon. If you have the Two-Weapon Fighting, Improved Two-Weapon Fighting, or Greater Two-Weapon Fighting feats, you may target an additional creature for each one of these feats you possess; these attacks must be made with your off-hand weapon."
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
