---
fileClass:
  - Ritual
keywords: Divination, Necromancy
cost: 1,250 gp
casting_time: 5 minutes
component_cost: 150 gp
prerequisites: 4 BCB, Decay (Nature-Anima) affinity talent
duration: 1 minute per BCB
description: Once completed this ritual causes a single corpse within reach to answer questions. The caster may ask one spell per two BCB they possess. The corpse’s is only aware or has knowledge of events that occurred during its life. Answers from the target are usually brief or cryptic, and if the creature would’ve been hostile or opposed you in life they may even attempt to deceive you. When talking to the dead the creature may use Bluff as if it were alive to deceive you if it would wish, but cannot otherwise refuse to answer a question. The creature only is capable of speaking in languages it knew when it was alive, and can only speak if the corpse has a mouth to speak with. Once a corpse has been affected by speak with dead it cannot be targeted again.
share: true
tags:
  - Rituals
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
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

dv.paragraph(text)
```