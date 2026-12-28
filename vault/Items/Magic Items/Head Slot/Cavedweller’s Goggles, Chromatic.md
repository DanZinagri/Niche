---
name: Cavedweller’s Goggles, Chromatic
share: TRUE
cost: 4300
bcb: 6
weight: 2
tags: ['Magic-Items','Head-Slot-Magic']
effect: These goggles function identically to the cavedweller’s goggles, but also provide the benefits of the dark rainbow lenses, prodiving (or enhancing) darkvision capable of perceiving color.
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