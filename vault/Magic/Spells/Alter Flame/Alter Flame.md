---
fileClass:
  - Spell
keyword: Evocation
prerequisite: Fire(Essence) Affinity
share: true
title: Alter Flame
tags:
  - Spell
target: One Flame (See Text)
duration: (See Text)
range: Close
action: 4 AP
saving_throw: None
spell_resistance: No
description: "You may begin to concentrate on an ongoing flame within close range. You may affect a flame of medium size category or lower. You may spend a spell point to instead allow the spell to continue without concentration for 1 round per BCB; and does not allow the caster to change what flame they are currently altering.\r\rAs part of casting the spell you may determine what action you wish to take on the flame. If the caster is concentrating on the spell they can choose one of the following actions to perform as part of concentrating. If allowing the spell to continue without concentration you must instead spend 3 AP each round on the following actions.\r\r- Move: You may force the flame to begin to move through the air; otherwise the flame remains within the last moved location. Once the spell ends, if the fire does not have a valid surface or fuel to continue burning, the flame is immediately extinguished. Creatures that come in contact with the flame take damage at the start of their turn appropriate for the size of the fire (see mundane fire rules). You may move a flame up to 10 feet + 5 feet per 2 BCB.\r- Grow/Shrink: You can cause the flame to grow or shrink by one size category per 4 BCB. The maximum size you can grow the flame is medium. Once the spell ends the fire will return to its normal size, though this may cause the flame to devour the fuel it was burning on faster during the time it was grown. If a flame would be shrunk below the size of Fine it is instead immediately extinguished. Growing or shrinking a flame requires a 3 AP action.\r\rThis spell can only affect mundane (non-magical) fires, not fire sustained by magical effects, or fires being affected by other casts of Alter Flame."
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