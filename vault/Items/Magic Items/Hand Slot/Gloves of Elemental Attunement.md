---
name: Gloves of Elemental Attunement
share: TRUE
cost: 18000
bcb: 9
weight: 3
tags: ['Magic-Items','Hand-Slot-Magic']
effect: When a wearer of this pair of gloves comes in contact with an element or an environment appropriate to that element (such as ice for cold, forest for nature, rocks for earth) they may attune the gloves to that element as a 4 AP action up to 1 round after this contact has been made.<br><br>Once attuned the gloves let the wearer count as possessing the associated elemental affinity talent for the purposes of preparing and casting spells. If the wearer changes the attuned element of the gloves to a different element, or removes the gloves they lose access to the associated elemental affinity talent and cannot cast spells of that element unless the regain that affinity talent; this applies to prepared spells as well, though the caster can cast the prepared spells again if they regain the affinity talent later. Gloves removed lose their attuned spell and must be attuned to an element once they are worn again.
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