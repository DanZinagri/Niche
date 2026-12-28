---
name: Gem Torch III
share: TRUE
cost: 300
bcb: 2
weight: 1
tags: ['Magic-Items','Slotless-Magic']
effect: This item is shaped like a torch with a large crystal affixed to the end of it. As a 3 AP action the wielder can perform a gesture or speak a command word to cause the gem to shed light within a radius similar to a torch; determined by the tier of gem torch. A tier 3 gem torch sheds normal light within a raidus 40 ft. radius, plus raises the light level by one step in an equal radius beyond the first. This cannot raise the light level beyond one step.  The wielder may command the torch to glow brighter causing it to shed bright light within the listed radius, normal light within an equal radius beyond the first, and raising the light level by one step in an equal radius beyond the second. This cannot raise the light level beyond one step. This effect lasts a number of rounds equal to the wielder’s Psyche modifier (minimum 2) before the gem torch fizzles. Once the torch fizzles it becomes unable to produce light for 1 minute, reduced by 1 round per point of the wielder’s Psyche modifier (minimum 1 round).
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