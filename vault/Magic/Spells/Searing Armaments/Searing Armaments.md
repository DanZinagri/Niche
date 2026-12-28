---
spell: Searing Armaments
tags:
  - Spell
fileClass:
  - Spell
share: true
title: Searing Armaments
keyword: Transmutation
Prerequisites: Fire(Essence) Affinity
Target: One Creature (see text)
Duration: Concentration or 1 round per BCB..
Range: Close
Action: 4 AP
Saving Throw: Resilience(Psy) Negates (see text)
Spell Resistance: Yes
Description: |-
  You concentrate on a creature in close range in an attempt to heat their held equipment. Make a Resilience(Psy) save attack against a creature. A successful save attack causes a metal weapon or other equipment they are holding to begin to rapidly heat as you continue to concentrate on the spell. The object becomes noticeably hotter in the first round but does not damage the creature. After sustaining the spell for 2 rounds the weapon begins to harm creatures attempting to hold it causing 1d4 points of fire damage for each round they continue to hold it.
  The damage improves by one step for each additional round the spell is concentrated on to a maximum of one step plus one step per 3 BCB. While most weapons are resistant to elemental damage, if this damage becomes enough to bypass the hardness of the weapon it may begin to damage the weapon each round due to the extreme heat. If you stop concentrating on the spell the weapon rapidly cools and returns to a safe temperature.
  The weapon while superheated in this way deals additional fire damage on attacks equal to the damage it causes the wielder.
  The caster may choose to instead allow the spell to continue without concentration by spending a spell point but without the concentration the spell becomes more fragile and the targeted creature is allowed a new save each round.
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