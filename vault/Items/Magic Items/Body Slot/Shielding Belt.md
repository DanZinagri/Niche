---
name: Shielding Belt
share: TRUE
cost: 2200
bcb: 4
weight: 4
tags: ['Magic-Items','Body-Slot-Magic']
effect: The wearer of this belt allows the wearer to use the raise shield reaction despite not carrying a shield. This is treated as an unenchanted light shield for the purposes of how much is added to the wearer’s Physical save. This item may be used 1 + the wearer’s Psyche modifier times per day.<br><br>Enhancement gems may be applied to this belt similar to a shield to allow it to provide additional bonus to Physical saves as an enchanted shield would.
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