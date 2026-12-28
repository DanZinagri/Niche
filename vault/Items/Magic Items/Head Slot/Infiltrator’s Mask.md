---
name: Infiltrator’s Mask
share: TRUE
cost: 27500
bcb: 10
weight: 1
tags: ['Magic-Items','Head-Slot-Magic']
effect: The wearer of this mask may touch a creature that is nor more than one size category larger or smaller than them as a 5 AP action action making a Mental save attack against them DC 20. Regardless if successful the wearer of this mask has the effects of the transformation cast on them taking on the appearance and race of the target creature. No additional traits are able to be added to this transformation beyond basic form (such as limbs), and natural weapons the creature’s form would have possessed. The disguise is nearly perfect in appearance and voice, removing the usual penalties for disguising as a creature of a different race, gender, or size, and granting a +10 bonus to their disguise checks to appear as that creature. The mask also copies any injuries the target may have sustained; thus using this mask on an injured or dead creature will impact the resulting disguise.<br><br>If the Mental save against the target was successful the wearer of the mask gains access to the target creature’s recent surface thoughts in addition to recent memories from the past hour; this portion of the ability only functions if the target was conscious and alive when this ability was utilized.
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