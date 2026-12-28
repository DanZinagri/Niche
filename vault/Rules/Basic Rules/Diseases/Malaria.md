---
tags: ['Diseases']
share: true
Description: "A disease usually transmitted through the bites of insects, giving potentially severe to deadly fever among other symptoms."
Type: "Injury"
DC: 22  
Onset_Time: "1d6 days"
Onset_Effect: "1d4+1 nonlethal damage and the subject becomes fatigued."
Cure: "2 consecutive saves"
Frequency: "1/day"
Save_Type: "Resilience(End)"
Effect: "The creature takes 1d2+1 Str and 1d4 End damage and is exhausted for 1 hour."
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
