---
name: Familiar (Su)
share: false
prerequisite: "-"
tags: ['Wizard-Studies', 'Wizard']
description: The wizard gains the service of a familiar who is the representation of his arcane power. The wizard gains a creature of his choice from the companion page. Regardless of its type the creature has the following differences from a normal companion.<br><br>The wizard’s companion progresses at the rate of 1 hit dice per 4 SPB levels(minimum 1)<br><br>The familiar’s hit points are equal to half the wizard’s total hit points.<br><br>The wizard may not directly apply companion talents to the familiar with his normal talents.<br><br>The familiar’s size is by default tiny rather than medium or small.<br><br>While the wizard’s companion is alive and within close range of the wizard he may cast spells normally even without an implement; and his familiar is treated as a +1 implement (improving by an additional +1 every 3 wizard levels after 1st to a maximum of +5).<br><br>If the wizard’s familiar dies or moves beyond close rage the wizard must make concentration checks to cast as if he was missing his implement, even if he is holding another one.<br><br>If the wizard’s familiar dies he must perform a ritual lasting 8 hours and costing 200 gp per SPB to bring it back.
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