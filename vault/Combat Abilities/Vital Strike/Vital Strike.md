---
fileClass:
  - Ability
share: true
title: "Vital Strike"
tags:
  - Combat-Ability
cost: "1 stamina, and 2 AP or more"
uses: "Main-hand attack and off-hand attack"
prerequisite: "2 ranks in Melee or Ranged"
description: "Make a single attack against a foe. If you hit, roll the weapon’s damage dice an additional time and add it to the total damage dealt by the attack. For each AP you spend beyond the first 2, you may add the weapon’s damage dice an additional time. The choice to spend additional AP must be made before the attack.<br><br>Damage modifiers or other dice are not added an additional time. These extra weapon damage dice are not multiplied on a critical hit, but are added to the total.<br><br>At 10 ranks in the combat skill used for the attack, you may automatically turn all 1s rolled by the weapon damage dice into 2s.<br><br>At 20 ranks, you may add your weapon damage dice an additional time.<br><br>At 30 ranks, you may choose a number of damage dice rolled as part of Vital Strike equal to your Focus modifier (minimum 1) before rolling. You may roll the selected dice twice and take the better result for each."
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
