---
fileClass:
  - Ritual
keywords: Wind
cost: 5,000 GP
casting_time: 10 Minutes
component_cost: 1,800 gp
prerequisites: BCB 8th, Air (Essence) or Void (Air-Anima) Affinity talent
duration: 1 hour per BCB
description: This ritual grants the ability to fly at a speed of 80 feet as a full-round action, with a bonus on fly skill checks equal to twice your BCB (maximum +30). This spell affects the caster plus one additional medium creature per 2 BCB; 4 medium creatures count as 1 large (4 large count as 1 huge creature, etc..). Each creature wishing to utilize this flight must spend a full-round action each round to continue to fly. If a creature does not spend the full-round action they instead fall a mere 60 feet per round and take no damage upon landing while the spell is in effect; if the spell would expire during this fall the normal rate of falling resumes. A creature may resume flight at any time while the spell is active by spending full-round actions again. A creature who is unable to take a full-round but can still take standard actions (such as being staggered) may still fly as a standard action, but the speed of the flight is reduced to 40 feet. When using this spell for long-distance movement, you can utilize this without tanking nonlethal damage; this means you can cover 64 miles in an 8-hour period.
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