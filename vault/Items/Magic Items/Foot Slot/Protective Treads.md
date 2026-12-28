---
name: Protective Treads
share: TRUE
cost: 5000
bcb: 6
weight: 2
tags: ['Magic-Items','Foot-Slot-Magic']
effect: When walking through a terrain hazard mundane or magical, such as the Thorny vines talent of the grasping vines spell, you may utilize the armor redirection ability to reduce the damage of the terrain, despite it not being an effect that would target the wearer's AC. In addition, as a reaction the wearer may choose to ignore any difficult terrain caused by such hazardous terrain when redirecting the damage to his armor for the remainder of his turn; this may only be used a number of times per day equal to the wearer's Psyche modifier (minimum 1).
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