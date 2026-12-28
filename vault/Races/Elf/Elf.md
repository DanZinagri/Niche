---
share: true
title: Elf
---
## Description

**Physical Description**: Elves tend to be taller and more slender than humans. Their long pointed ears are their most recognizable trait. Their eyes tend to be wider and larger than that of humans as well. Elves after this tend to vary a bit between the different heritages, with the most noticeably different being the Dusk elves, having coal black to a darker bluish tinted skin tone.

Unlike humans also elves are a very long lived race, reaching adulthood around 100 years, and living for thousands of years. Their physical appearance is nearly unchanging as they age, only showing signs of aging near the end of a elf’s life.

The average height of a male elf is between 5’ 6”  and 6’ 8” and from 116 to 158 lbs.

The average height of a female elf is between 5’6” and 6’ 4” and from 96 to 126 lbs.

**Society**: Elves tend to be a somewhat reclusive race, living within nature. Due to their longer lives elven society tends to be fairly unchanging, and even the more radical idea youths tend to either leave elven society or simply integrate in before any change in ruling can occur.

The places they live tend to have very little worked stone, and if they do contain a stone building, while usually beautiful in their craftsmanship, where designed by shaping the stone with magic rather than by hand. Their cities tend to look to some like they’re both orderly and overgrown, with many trees/bushes lining the wood or stepping-stone laid paths, but none of it actually impeding movement or daily activities.

Elves tend to be led by a small council of elders, with newly nominated taking their place as they either die or retire, many not staying in the position for their full life. If an elf is particularly gifted in the arcane or the magics of nature they may be appointed to the council as well, though usually only one or two hold such a position before their usual time.

**Relations**: Elves tend to be dismissive of other races, though generally not outright hostile towards them. Elves tend to have more respect for individuals over groups as a whole, though due to their long lives may cause disputes, feuds, and other disagreements with other races to linger far longer than other races would.

**Type**: Humanoid(Elf)
```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("#Races and #Elf-Heritages") //if you use tags over folders
// Loop through pages
for (let p of pages.sort(p => p.file.name, 'asc')){
  // dv.paragraph("<br>")
  // dv.paragraph(dv.fileLink(p.file.name,false)) // link to note
  // dv.el("article", await dv.io.load(p.file.path)); // note body

const frontmatter = Object.entries(p.file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags','FileClass']

let text = "";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<b>" + frontmatter[i][0] + "</b>:    " + frontmatter[i][1] + "<br><br>";
  }
  
}
text += ""

dv.el("h2",""+p.file.name+""); // note title
dv.paragraph(text+"For a Complete Listing of Feats for this hertiage see: [[List of "+p.file.name+" Feats]]")

}
```