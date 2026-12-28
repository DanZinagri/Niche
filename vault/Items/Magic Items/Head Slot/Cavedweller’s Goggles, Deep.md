---
name: Cavedweller’s Goggles, Deep
share: TRUE
cost: 50000
bcb: 10
weight: 3
tags: ['Magic-Items','Head-Slot-Magic']
effect: The wearer of these goggles may activate them as a 1 AP action to grant themselves greater darkvision with a range of 30 feet; if the wearer already possesses greater darkvision, this improves their existing darkvision by an additional 30 feet. If the wearer possesses darkvision but not greater, their darkvision improves by 30 feet, but only in conditions their darkvision would normally be able to see in. This effect lasts for a number of hours per day equal to the wearer’s Psyche modifier (minimum 2). The wearer may always choose to deactivate the goggles using an additional 1 AP action, allowing the wearer to resume their function later.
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