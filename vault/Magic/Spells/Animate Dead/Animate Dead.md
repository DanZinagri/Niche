---
fileClass:
  - Spell
keyword: Decay; Necromancy
prerequisite: Decay(Nature-Anima) Affinity
share: true
title: Animate Dead
tags:
  - Spell
target: One Humanoid Corpse (see text)
duration: Instantaneous
range: Touch
action: 4 AP
saving_throw: None
spell_resistance: No
description: The caster may spend a spell point to reanimate the body of a recently deceased creature, if the body is too decayed or too maimed to function (GM discretion) the spell may outright fail, or produce a defective undead (usually requiring at least 80% of a skeleton or body to still be present). Once animated the newly created undead lasts indefinitely until destroyed, and remains loyal to the caster.<br><br>The statistics of this creature is determined by the type of creature it was in life, using the Companion Page to determine specifics, such as its base form and other appropriate talents or traits, such as natural weapons and limbs (ignoring any affinity or form talent prerequisites). The Companion Type should always be undead. The newly created undead has the same number of hit dice as when it was alive, selects a base form matching its form (usually biped for humanoids for example), and automatically gains the undead companion type. The companion gains the undead creature type as well gaining all the usual effects of this creature type. Otherwise the creature retains none of its abilities or special movement modes from when it was alive. The animated dead may benefit from any equipment it possessed or any you provide.<br><br>You can control only 4 HD worth of undead creatures per BCB. If you exceed this number, all the newly created creatures fall under your control, and any excess undead from previous castings become uncontrolled. You choose which creatures are released. In addition you may decide at any point to relinquish control of any undead you currently control. Animated creatures above Large size or smaller than Tiny sized count as 2 HD higher for the purposes of determining your animate dead HD limit. At 10th BCB Huge and Diminutive creatures a treated as only costing 1 HD higher.<br><br>Unlike normal companions, animated undead by default are mindless, possessing a 0 intelligence and having no feats or skill ranks, except for any proficiencies the base creature possessed. You may only issue simple commands to your controlled undead such as “go”, “stay”, “follow me”, “attack”, or “guard”; more complex commands are generally not understood by the undead.<br><br>Unless otherwise specified you may not add companion talents to an animated dead like a normal companion, nor does it grow in strength as you gain additional BCB. When an animated dead is reduced to 0 hit points it is destroyed, and unable to be animated again.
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