---
spell: Enhance Senses
tags:
  - Spell
fileClass:
  - Spell
share: true
title: Enhance Senses
keyword: Transmutation
Prerequisites: Nature(Essence) Affinity
Target: You
Duration: Concentration, or 1 minute per BCB (see Description).
Range: Personal
Action: 4 AP
Saving Throw: None
Spell Resistance: No
Description: |-
  You may grant yourself enhanced senses, improving your ability to search for and notice minute details, depending on the Sense Type talent applied to it. You may attempt a Perception check using that sense type as part of casting this spell (normally making a non-reactionary Perception check is a 2 AP action); you may roll twice and take the better result on this check. You may concentrate to maintain this effect, making another Perception check each round with a cumulative +1 circumstance bonus on that check (up to a maximum of your BCB).
  You may spend an additional spell point to allow this effect to persist for 1 minute per BCB, but doing so only grants its benefits when taking a 2 AP action to attempt a non-reactionary Perception check (including granting the cumulative bonus on Perception checks made during consecutive rounds).
  You may spend a spell point when casting this spell to instead create the effect as a lens, mirror, music box, or other hand-held object which allows you to share the benefits of this spell with adjacent creatures (allowing each creature adjacent to you to make a Perception check as a free action when the spell is cast, or at the start of your turn). 
Special: When you gain this spell, if you don't already have one, select a single Sense Type talent that you qualify for (if you do not qualify for any Sense Type talents you cannot select this spell). For the purposes of prepared casters, this spell does not take a slot to prepare but also cannot be used without a Sense Type talent prepared; Sense Type talents take up slots as normal.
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