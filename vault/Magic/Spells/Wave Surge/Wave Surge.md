---
spell: Wave Surge
tags:
  - Spell
fileClass:
  - Spell
share: true
title: Wave Surge
keyword: Creation, Maneuver
Prerequisites: Water(Essence) Affinity, BCB 3rd
Target: (See Text)
Duration: 1 Round + 1 round per 5 BCB
Range: Close
Action: 4 AP
Saving Throw: (See text)
Spell Resistance: No
Description: |-
  You may spend a spell point to create a wave of water that starts at your location that moves 30 feet per round in a direction of your choosing to a maximum of close range. Creatures struck by the wave are subject to a trip maneuver using twice your BCB in place of your rank bonus in Melee and your CAM in place of your Strength for determining your MSB for this maneuver. On success the creatures struck are knocked prone, on two degrees of success or higher they are also carried by the wave during the wave's movement for this round. You receive a +25 bonus to this check if the creature is already caught within the wave. Creatures may attempt a MSB or Athletics check to swim attempt a check, against the MSB of the spell, on their turn to escape the wave on their turn, though the creature is limited by their usual swim speed for how far they can swim out of the wave. Creatures within the wave may begin the suffocate if they cannot breathe in water and receive only half their usual time to hold their breath due to the battering motions of the wave.
  The wave is 10 feet high, 5 feet long, and 5 feet wide. Objects larger than the wave stop all movement of the wave and immediately end the spell, while creatures of larger size can still be tripped by the wave but not carried by it if they are larger than the wave.
  At 8th BCB you may spend an additional spell point when casting this spell to improve the size of the wave by an additional 5 feet in length, width, and height.
Special: If created in a square on top of existing water, that at least covers the entire square, reduce the AP cost of the spell by 1 (minimum 1); as you utilize the existing water instead of conjuring new water, moving the existing water.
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