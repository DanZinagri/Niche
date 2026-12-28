---
fileClass:
  - Talent
prerequisite: Any Affinity Universal Talent
share: true
keyword: 
tags:
  - Magic-Talent
  - Alter-Talents
benefit: As a trait, you may change a creature’s size. You may enlarge or reduce a creature’s size by one category, +1 additional size category per 5 BCB, enlarging or reducing the size of their equipment as well. You cannot enlarge beyond Large size nor reduce beyond Tiny size until 10 BCB, and can never enlarge beyond Huge nor reduce beyond Diminutive.
special: See the “Creature Size Chart” in the combat rules for a list of all the adjustments a creature gains for a change in size.<br>Any weapons or equipment the creature may possess are automatically resized to them for the duration of this effect.
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags','FileClass']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```