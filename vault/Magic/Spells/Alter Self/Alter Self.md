---
fileClass:
  - Spell
keyword: Polymorph
prerequisite: (See Text)
share: true
title: Alter Self
tags:
  - Spell
target: One creature
duration: Concentration or 1 minute per BCB(see description)
range: Personal
action: 3 AP
saving_throw: None
spell_resistance: Yes
description: "Upon casting this spell can alter yourself for as long as you concentrate or may spend a spell point to allow the spell to continue without concentration for 1 minute per BCB. The spell may be dismissed as a 3 AP action.\r\rWhen using alter self the caster applies a series of traits to themself. Traits available are determined by Alter and Form talents the caster possesses. The traits themselves do not change a creature’s base physical form, but instead augment them with their special characteristics (such as natural attacks, vision, movement modes, size adjustments, and more). The caster may grant a maximum number of traits to themselves equal to 2 + 1 per 5 BCB and cannot grant the same trait more than once unless specified otherwise. These traits may be selected from any Alter or Form talent they possess and do not require all traits to be chosen from the same talent.\r\rTraits that grant a limb already possessed by your exisiting form may either grant the additional limb; or you may choose choose not to but still gain any benefits related to gaining that limb; such as natural weapons or movement modes. If you already possess that benefit this trait then has no effect; such as granting a natural attack to a limb that already possessed it, or a movement mode already granted to you."
Special: When you gain this spell, if you don’t already have one, select a single form or alter universal talent that you qualify for (if you do not qualify for any form talents you cannot select this spell). For the purposes of prepared casters this spell does not take a slot to prepare, but also cannot be used without a form talent prepared, form and alter talents take up slots as normal.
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
