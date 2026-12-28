---
name: Heroic Undead
share: false
prerequisite: Necromancy, Wizard 13th
tags: ['School-Specialization', 'Wizard']
description: Your risen undead retain much more of their original self to the point it's difficult to determine their undead nature. Undead summoned by you retain 1 additional feat or ability they had from when they were alive and have a 5 intelligence. In addition your undead may speak normally. You may choose to allow your undead to look nearly alive, rather than decayed, requiring creatures to make a sense motive check against 15+ your wizard level to spot if they’re undead. If your undead possess intelligent undead they improve their intelligence to 10 or their intelligence score from when they were alive (whichever is higher).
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