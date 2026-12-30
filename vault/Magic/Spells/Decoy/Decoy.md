---
fileClass:
  - Spell
keyword: Illusion
prerequisite: Fire(Essence) Affinity
share: true
title: Decoy
tags:
  - Spell
target: Self
duration: Concentration or 1 minute per BCB (see description)
range: Personal
action: 4 AP
saving_throw: None
spell_resistance: No
description: "You create two illusionary copies of yourself which shares your space and mimics your movements, including moving with you, for as long as you concentrate. You may spend a spell point to the spell to continue without concentration for up to 1 minute per BCB.\r\rAttacks targeting you, including spells that make an attack, have a chance to target the illusionary copy instead. The copy uses your chance to Dodge as its only defense, and is destroyed if an attack against it succeeds. At 6 BCB, and every 6 BCB thereafter, an additional copy is created; while concentrating to maintain this spell, you regain 1 copy at the start of your turn if you are below your maximum number of copies (2 + 1 per 6 BCB). The attacker then rolls a d100 for each attack to determine whether the attack is targeting a copy (with 3 copies present the attacker would need above a 75 to hit you as it would be a 25% chance to hit the right target). The spell ends when no copies remain, even if you are concentrating to maintain it. Area spells and spells which do not make an attack are not affected by your copies, nor do they destroy them.\rThe attacker must be able to see the illusion to be fooled. If the attacker is blind, or would have some way of easily detecting the real creature, such as blindsight or lifesense, the attacker need not roll to determine if it is attacking the copy."
---

```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})
const exclusions = ['Share','Tags','FileClass','Spell','Title']
let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"
dv.paragraph(text)



let curSpell = dv.current().title
let spellTagText = 'Spell-Talents'
let pages = dv.pages("#Spell-Talents").where(p => p.spell == curSpell).groupBy(p => p.tags.find(x =>x!==spellTagText)) //if you use tags over folders
// Loop through groups
//Just grabbing the first tag that isn't the spell-talents tag
//If we need it to show up in multiple tags in the future, or these get other tags that cause a problem, this would need to instead get a list of all tags in the above group, bring that back, then do an individual pull of each of those tags below where it also has the spell-talents tag, excluding others somehow.
//Alternatively, it might make more sense for the talent type tag to move somewhere besdies generic tags, and become an array there if multiple are needed
for (let group of pages.sort(p => p.key, 'asc').sort(p => p.key.startsWith("General"), 'desc')) {
    //This compare is useless now, but I don't want to reorganize it
    if (dv.compare(group.key,spellTagText)) {
        dv.span("---")
        let displayText = group.key.replaceAll("-"," ") + " Talents"
        dv.header(1,displayText)
        dv.span("---")
        for (let p of group.rows.sort(p => p.file.name, 'asc')){
            //Pull all the frontmatter for the object so it can be parsed
            const frontmatter = Object.entries(p.file.frontmatter).map((obj) => {
            obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
            return obj;
        })
        const exclusions = ['Share','Tags','FileClass']
        let text = "<table>";
        for (let i = 0; i < frontmatter.length; i++) {
          if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
          text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
          }
  
        }
        text += "</table>"
        dv.el("h2",""+p.file.name+""); // note title
        dv.paragraph(text)
    }
}
}

```