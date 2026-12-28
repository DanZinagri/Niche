---
spell: Transformation
tags:
  - Spell
fileClass:
  - Spell
share: true
title: Transformation
keyword: Polymorph
Prerequisites: See Text
Target: One Creature
Duration: Concentration or 1 minute per BCB(see description) (Dismissible)
Range: Touch
Action: 4 AP
Saving Throw: Resilience
Spell Resistance: Yes
Description: |-
  You can change the form of yourself or a touched willing creature for as long as you concentrate or you can spend a spell point to allow the spell to continue without concentration for 1 minute per BCB; and may dismiss the spell as a 3 AP action.
  When using transformation the caster must choose a
  form talent
  , as well as apply a series of traits for them. Form talents change a creature�s physical form (dragon, animal, humanoid), while traits are special characteristics (such as natural attacks, size, movement modes, etc..). The caster may grant a maximum number of traits equal to 2 + 1 per 5 BCB and cannot grant the same trait more than once unless specified otherwise.
  A form talent causes that creature�s physical form to change into that of another creature, gaining any listed limbs and losing others that it possessed. �The target loses any extraordinary or supernatural abilities, natural attacks, and movement types dependent on their original form (darkvision, scent, wings, claws, etc., usually granted by a character�s race) and gains the listed benefits in their place. Alternate sources of physical traits (such as a class feature that grants a natural weapon) still function.
  The list of traits you may apply are pulled from any known form or alter talents known. If a trait would grant a limb your form talent already grants you may gain the additional limb or choose not to (but still gain any benefits related to gaining that limb such as the aquatic form tail riptide). 
Special: When you gain this spell, if you don't already have one, select a single form universal talent that you qualify for (if you do not qualify for any form talents you cannot select this spell). For the purposes of prepared casters this spell does not take a slot to prepare, but also cannot be used without a form talent prepared, form and alter talents take up slots as normal.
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