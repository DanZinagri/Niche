---
tags: ['Diseases']
share: true
Description: " Similar to Cholera, Dysentery is an intestinal disease caused by ingesting contaminated food or drink, but unlike Cholera Dysentery can result in intestinal bleeding making it potentially much more lethal to a creature."
Type: "Injury, or Ingested"
DC: 22  
Onset_Time: "1d4-1 days (minimum 1)"
Onset_Effect: "1d4 End damage damage and the subject gains the sciekend condition."
Cure: "4 saves"
Frequency: "2/day"
Save_Type: "Resilience(End)"
Effect: "1d4 End damage, nauseated condition for 1 minute, and the creature will require an additional ½ gallon of water to avoid dehydration."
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
