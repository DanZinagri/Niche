---
tags: ['Diseases']
share: true
Description: "The source of this disease is not fully understood, but it is characterized by the creature’s constant shaking; making precise activities more difficult. Tremor has no direct cure and requires magical intervention to cure."
Type: "Injury"
DC: 16  
Onset_Time: "1d4 days"
Onset_Effect: "-4 penalty to all Agility-based skill checks."
Cure: "Incurable(see note)"
Frequency: "4/day"
Save_Type: "Resilience(End)"
Effect: "The creature becomes staggered for 1 round, and gains the effects of the entangled condition for 1 minute thereafter. **Note**: Tremor is incurable and requires a form of magical treatment to remove."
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
