---
name: Obscuring Hat
share: TRUE
cost: 2000
bcb: 4
weight: 2
tags: ['Magic-Items','Head-Slot-Magic']
effect: While worn the wearer as a 4 AP action may cause this hat to begin to obscure their face, making it difficult for others to get a clear view of the wearer’s face. Creatures in passing may not discern details of the wearer’s face though may still not other details such as height or build.<br><br>A creature may attempt to see through the illusion of the hat, but requires a 3 AP action to focus on the wearer. While focusing the opposing creature must make a Willpower save against 10 + ½ the wearer’s hit dice + the wearer’s Psyche modifier (minimum 1). If the creature succeeds they are capable of seeing the wearer’s features clearly.<br><br>Deactivating the hat is another 4 AP action.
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