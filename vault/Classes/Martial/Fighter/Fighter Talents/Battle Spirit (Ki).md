---
share: false
prerequisite: Battle Focus talent
tags: ['Fighter-Talents', 'Fighter']
description: You may spend 1 stamina at the beginning of your turn as a free action to immediately enter Battle Focus even if you have yet to successfully attack a foe. In addition, when in Battle Focus the fighter may spend 1 stamina as a reaction to grant his weapon a +1 enhancement bonus while he maintains Battle Focus; this bonus may stack with any enhancement bonus currently on the weapon (though not with itself). This Enhancement bonus increases by 1 per 3 fighter levels he possesses.<br><br>When the fighter uses this ability, the total enhancement bonus of the enhancement bonus of the weapon cannot exceed +5; but attacks with the weapon ignores 1 point of DR or Deflection a creature possesses for every +1 the weapon would have gone above +5.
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