---
share: false
prerequisite: Eldritch Knight 2nd
tags:
  - Eldritch-Knight
  - Eldritch-Knight-Talents
description: The Eldritch Knight increases the Hardness of his wielded implement by 1, +1 per 5 Eldritch Knight levels. In addition he may once per day, as 1 AP action, add his SPB in Eldritch Knight as a number of temporary hit to his Implement; these temporary hit points last 24 hours, and cannot stack with themselves.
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
