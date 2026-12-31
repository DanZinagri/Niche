---
fileClass:
  - Ritual
keywords: Transmutation
cost: 200 gp
casting_time: 30 Minutes
component_cost: 10 gp (Varies)
prerequisites: Earth(Water-Anima) Affinity
duration: Permanent (see text)
description: This ritual allows the caster to target an object with text or other form of written language on it allowing the caster to add some level of obfuscation to the text. Text targeted by this ritual replaces the usual difficulty of this decphiering with -2 for each point of the SPB, and -3 for each point of the Psyche modifier, of the caster casting the ritual.<br><br>At 8th SPB the caster may begin to transform the text into magial runes changing the check from Profession(Linguist) to Knowledge(Arcana) to decipher, requiring a level of magical knowledge to unravel the mystery. This form of encryption adds an additonal 100 gp to the component cost of this ritual.<br><br>At 12th BCB the caster may begin to cause the text to become enchanted causing the words to constantly shift and move under the gaze of any onlooker. This requires a concentration check (difficulty -10, and -2 for each point of the caster’s SPB) each time the creature attempts to decipher the text, and again for each hour spent deciphering the text. Adding this to the spell adds an additional 1,000 gp to the component cost of the ritual; this may be applied independantly to the magical magial runes or to normal encryption; if done without encryption this instead just makes basic text difficult to read but otherwise requiring no decphiering.<br><br>A creature may always double the final component cost of the ritual to impose an additional -20 penalty on the check. The caster of the ritual may always undo the magical encryption by spending a 4 AP action to will the text into its original state, doing so permanently undoes the effects of this ritual.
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
