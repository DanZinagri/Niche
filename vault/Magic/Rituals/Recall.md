---
fileClass:
  - Ritual
keywords: Rift
cost: 20,000 gp
casting_time: 1 hour
component_cost: 5,000 gp
prerequisites: BCB 5th, Void (Air-Anima) Affinity talent
saving_throw: Willpower (Negates)
duration: 2 days per BCB
description: You may attune to the location the ritual was performed at. For a number of days equal to twice your BCB you may perform a follow-up ritual to return back to the attuned location, regardless of distance. This follow-up ritual has no component cost but does require 1 minute of time to cast. You can bring along objects as long as their weight doesn’t exceed your maximum load. You may also bring one additional willing creature of medium size or smaller creature (carrying gear or objects up to its maximum load) per three BCB levels. A Large creature counts as two Medium creatures, a Huge creature counts as four Medium creatures, and so forth. Unwilling creatures or creatures with spell resistance, besides you, may attempt a Willpower save to negate this ability.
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