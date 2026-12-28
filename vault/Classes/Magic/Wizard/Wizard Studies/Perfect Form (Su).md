---
name: Perfect Form (Su)
share: false
prerequisite: Wizard 10th, Transmutation Dedicated Study
tags: ['Wizard-Studies', 'Wizard']
description: When casting a transmutation spell that grants an enhancement bonus to a physical ability score, you may spend an arcane reservoir point to improve the bonus by 2. At 15th level this bonus improves by an additional 2.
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