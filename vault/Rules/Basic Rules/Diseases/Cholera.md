---
tags: ['Diseases']
share: true
Description: "An intestinal disease with various sources, but most commonly occurs due to ingesting contaminated food or drink from unsanitary conditions and sources."
Type: "Injury, or Ingested"
DC: 18  
Onset_Time: "1d4-1 days (minimum 1)"
Onset_Effect: "1d4 nonlethal damage and the subject gains the sickened condition."
Cure: "4 saves"
Frequency: "2/day"
Save_Type: "Resilience(End)"
Effect: "1d4+1 nonlethal damage, nauseated condition for 1 minute, and the creature will require an additional ½ gallon of water to avoid dehydration."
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
