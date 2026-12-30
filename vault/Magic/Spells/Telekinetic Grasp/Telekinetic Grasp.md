---
spell: Telekinetic Grasp
tags:
  - Spell
fileClass:
  - Spell
share: true
title: Telekinetic Grasp
keyword: Force; Maneuver
Prerequisites: Void(Air-Anima) Affinity
Target: Creature
Duration: Concentration (see description)
Range: Close
Action: 3 AP
Saving Throw: None
Spell Resistance: No
Description: |-
  You attempt to grapple a single creature using the power of telekinesis. This spell allows you to make a grapple combat maneuver at range using your BCB in place of half your ranks in Melee and your CAM in place of your strength modifier for determining your MSB. If successful the creature becomes grappled as if you were adjacent to them; and you may maintain the grapple, but cannot use this spell to pin, move, or damage a foe as part of sustaining the grapple. This grapple only may continue as long as you concentrate on the spell, dropping concentration immediately ends the grapple; performing the sustain as part of the action to concentrate on the spell each round. For the purposes of escaping the grapple the creature treats your CMD as equal to your CMB when using this spell rather than your usual CMD. If you fail to maintain the grapple or the creature successfully escapes the grapple the telekinetic grasp immediately ends.
  You may spend a spell point as part of casting this spell to allow your grapple with this spell to damage or move creatures when maintaining the grapple. When choosing to damage foes; allowing you to deal 1d6 + CAM damage on successfully initiating a grapple as well as on maintaining a grapple. When choosing to move a foe, you may move the creature 10 feet plus an additional 5 per 5 BCB you possess; this cannot move a creature vertically, nor go beyond the maximum range of the spell. In addition when you first grapple the creature with this spell you may deal damage to them as if you had chose to damage the creature as part of a maintain.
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