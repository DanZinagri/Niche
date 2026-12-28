---
name: Talisman of Elemental Protection III
share: TRUE
cost: 1500
bcb: 4
weight: 0.5
tags: ['Magic-Items','Temporary-Magic']
effect: An elemental talisman of protection is attuned to a single element when created. When the wearer would be struck by elemental damage they may activate the talisman as a reaction. Doing so grants the wearer resistance versus that element against the triggering attack as well as for 1 round after activation. The amount of resistance and price of the talisman varies based on the tier of the talisman. Resist 3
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