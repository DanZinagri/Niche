---
spell: Wield Element
tags:
  - Spell
fileClass:
  - Spell
share: true
title: Wield Element
keyword: Evocation
Prerequisites: One Affinity Keyword Universal Talent.
Target: Self
Duration: 1 minute per BCB
Range: Personal
Action: 4 AP
Saving Throw: none
Description: |-
  You may spend a spell point to yourself the ability to summon and throw your chosen element in one hand. The damage of this spell is determined by the affinity talent used to cast it and the associated damage type of the affinity.
  You may throw a number of elemental attacks with this ability equal to 3+your SPB. Once the maximum amount has been thrown or the duration of this spell has expired this effect immediately ends. This is treated as a thrown weapon with a range increment of 20 feet. If the associated damage type would be elemental this spell targets touch AC, otherwise all physical damage targets normal AC as normal. If dealing physical damage, creatures struck by this ability take 1d6 plus your CAM (rather than Strength), or 1d4 plus your CAM if targeting touch. This damage die improves by two steps for every 5 BCB you possess. As part of casting this spell you may make a single thrown weapon attack with this element.
  You may spend an additional spell point when casting this spell to conjure an element in another hand allowing for off-hand weapon attacks to be made while throwing. This second hand uses the same pool attacks as the main hand for determining the maximum number of thrown attacks that may be made.
  At 4 SPB you may spend an additional spell point to cause these to be treated as enchanted, gaining a +1 enhancement bonus to attacks and damage rolls for every 4 SPB you possess.
  The wielder may not be disarmed of this elemental thrown weapon, nor can they drop this weapon; though the wielder may choose to suppress the effects of the spell as a free action to free up their hand; though cannot regain the benefits of the spell in that hand while holding another object in that hand.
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