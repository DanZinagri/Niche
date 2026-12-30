---
fileClass:
  - Ritual
keywords: Rift
cost: 50,000 gp
casting_time: 1 hour
component_cost: 8,000 gp
prerequisites: BCB 14th, Void (Air-Anima) Affinity talent
saving_throw: Willpower (Negates)
duration: Instantaneous
description: This spell instantly transports you to a designated destination, with no range limit. Interplanar travel is not possible. You can bring along objects as long as their weight doesn’t exceed your maximum load. You may also bring one additional willing creature of medium size or smaller creature (carrying gear or objects up to its maximum load) per three BCB levels. A Large creature counts as two Medium creatures, a Huge creature counts as four Medium creatures, and so forth. All creatures to be transported must be in contact with one another, and at least one of those creatures must be in contact with you. Unwilling creatures or creatures with spell resistance, besides you, may attempt a Willpower save to negate this ability.<br><br>You must have some clear idea of the location and layout of the destination. The clearer your mental image, the more likely the teleportation works. Areas of strong physical or magical energy may make teleportation more hazardous or even impossible. If you attempt to teleport with insufficient information (or with misleading information), you disappear and simply reappear in your original location and the ritual is wasted.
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