---
fileClass:
  - Spell
keyword: Creation
prerequisite: Earth(Water-Anima) Affinity
share: true
title: Instant Armor
tags:
  - Spell
target: One willing creature.
duration: 10 minutes per BCB.
range: Touch
action: 4 AP
saving_throw: Mental(Foc) negates
spell_resistance: No
description: "You may spend a spell point to touch a willing creature creating a suit of armor, or a shield, with which you are proficient. This created armor or shield may be of almost any material (such as metal, stone, or ice) using the normal statistics for armor or shields of its type. Armor created in this way only has a number of hit points equal to 5 + 5 per BCB + CAM instead of its usual hit point value; though retains its normal hardness. If cast on a creature already wearing armor it replaces any armor they have instead utilizing the statistics of the conjured armor instead; the conjured armor does not gain the benefits of any enhancement bonuses the existing armor had and instead uses its own values (if any).\r\rThe spell automatically ends when the conjured armor reaches 0 hit points, but does not gain the broken condition at half hit points like normal armor. This armor may be targeted by abilities such as Enhance Equipment to grant it an enhancement bonus, but enhancement bonuses granted in this way do not grant additional hit points like normal armor of its type; but may still improve the hardness as usual. Either the caster or the creature wearing the created armor may dismiss the spell as a 2 AP action."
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