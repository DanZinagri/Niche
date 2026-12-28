---
name: Swordsman’s Buckle
share: TRUE
cost: 850
bcb: 2
weight: 2
tags: ['Magic-Items','Body-Slot-Magic']
effect: This buckle may be applied to a single weapon with the blade keyword. Once applied the buckle melds into the item harmlessly and can be un-melded at any point. Once melded the wearer can cause the weapon to transform into a belt to be worn by the wearer. When in this state the weapon is unassuming and simply looks like a metallic belt. A creature attempting to identify the item may determine the magic of the belt, but otherwise be unable to tell the type of weapon before it was transformed.<br><br>The weapon may be up to one size category larger or smaller than the wearer, though weapons of larger size may look more like armor covering the abdominal region of the wearer rather than a belt due to the large amount of material to be transformed.<br><br>Transforming a weapon using this is a 3 AP action. The wearer may draw and transform the weapon as a reaction a number of times per day equal to their Psyche modifier (minimum 1).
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