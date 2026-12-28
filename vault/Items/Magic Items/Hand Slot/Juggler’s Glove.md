---
name: Juggler’s Glove
share: TRUE
cost: 100
bcb: 1
weight: 1
tags: ['Magic-Items','Hand-Slot-Magic']
effect: This pair of gloves may be bought as a single item or as a pair. Normally these gloves provide no bonus, but have a slot for an enhancement gem and seal similar to a normal weapon. When an enhancement gem or seal is applied to this item it confers this bonus to any weapon currently held in that hand; including unarmed strikes and natural weapons if they are with that hand. Weapons thrown with this glove (improvised or not) retain their enhancement bonus until the attack with them resolves.<br><br>The enhancement bonus and special abilities of these gloves overwrite the enhancement bonus and special abilities of the weapons held even if they would be better. The wearer of these gloves may choose to suppress or resume their effects as a reaction.
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```