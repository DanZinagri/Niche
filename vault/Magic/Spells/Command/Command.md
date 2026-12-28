---
spell: Command
tags:
  - Spell
fileClass:
  - Spell
share: true
title: Command
keyword: Enchantment, Mental
Prerequisites: Nature(Essence) Affinity
Target: One Living Creature.
Duration: Concentration or 1 round per BCB
Range: Close
Action: 4 AP
Saving Throw: Resilience(Psy) negates
Spell Resistance: Yes
Description: |-
  You may spend a spell point to concentrate on a single creature. Each turn you may give the targeted creature a single command, which it obeys to the best of its ability from the following list
  Come: On its turn the creature moves towards you as quickly as possible for 1 round, taking no other action but moving during its turn. This movement may provoke attacks of opportunity as normal.
  Go: On its turn the creature moves away from you as quickly as possible for 1 round, taking no other action but moving during its turn. This movement may provoke attacks of opportunity as normal.
  Drop: On its turn the creature drops whatever it is holding. It may not pick up any dropped item on the same turn it dropped it.
  Fall: The subject falls prone on its turn. It may not stand up on the same turn, but may act normally while prone, taking penalties as normal.
  Halt: The subject stands in place for 1 round. It may not take any actions but is not treated as helpless.
  Kill: You give the target an urge to kill its nearest ally, which it obeys to the best of its ability. The target attacks its nearest ally on its turn with a melee attack. The target will move or charge to it�s nearest ally to make this attack, or will use its turn to get as close as possible if unable to..
  For the duration of the spell the creature receives a new Resilience(Psy) save to attempt to end the spell on each of its turns, forcing a new save attack from the caster each time. Each round the caster must spend a 2 AP action to give a new command even if it's the same command as the previous round. You may spend an additional spell point to allow the spell to continue without concentration.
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