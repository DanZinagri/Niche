---
name: Wise Monkey’s Blessing
share: TRUE
cost: 10000
bcb: 8
weight: 1
tags: ['Magic-Items','Head-Slot-Magic']
effect: The Wise Monkeys' Blessing allows the wearer to gain a +25 bonus to concentration checks made to attempt to cast a spell without a verbal component as a reaction when casting a spell.<br><br>In addition when the wearer of this item fails a saving throw that would give the wearer the blind or deafened condition they may spend a reaction to reroll that saving throw at a +5 bonus; the new result must be used even if worse.<br><br>The wearer of this item may utilize these effects a number of times per day equal to the wearer’s Psyche modifier (minimum 2).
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
