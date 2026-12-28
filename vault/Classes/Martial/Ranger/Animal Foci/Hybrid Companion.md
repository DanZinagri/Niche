---
share: false
prerequisite: Animal Companion
tags:
  - Ranger
  - Ranger-Animal-Foci
description: The ranger may select Avian, Beast, Serpent, or Arachnid form. The Ranger's companion is treated as having access to the selected form talent for the purposes of what traits it may add to itself. This Animal Foci may be selected more than once each time selecting a new form talent. In addition should the ranger gain a new animal companion of a different base form, the ranger may retrain this talent to a new form should their new selection be one previously selected by this Animal Foci.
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