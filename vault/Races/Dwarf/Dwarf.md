---
share: true
title: Dwarf
---
## Description

**Physical Description**: Dwarves are a short and stocky race, and tend to be around a foot shorter than most humans. Their builds tend to be wider giving them a burly appearance. Beards are a common trait amongst dwarves both male and female; with both generally priding themselves on the length of their hair and beards, and it is not uncommon to see beards either decorated or in braids. While it may not be uncommon for female dwarves to shave their beards, it is generally seen as a social taboo for a male dwarf to do so, and generally only done by dwarves who have left their kingdoms to live amongst other races.

Dwarves are a longer lived race, living for hundreds of years. Unlike the longer lived elves they do age at a steady rate rather than just at the end of their lifespans, though a dwarf’s hair greys much slower and only the truly oldest of dwarves will have pure white hair.

Male dwarves range from 3’ 11” to 4’ 5” and anywhere from 164 to 206 lbs.

Female dwarves range from 3’ 9” to 4’ 3” and anywhere from 134 to 176 lbs.

**Society**: Dwarves tend to live in mountain citadels, with usually entire mountains that they slowly over generations mine out and make home. Dwarves tend to have a love of stonework and metalcraft, and this is shown in the decoration of their homeland, with grand statues, mastercraft arms and armor, and even exquisite jewels and jewelry.

While working by hand is a common thing for dwarves, they tend to also be fairly adept with magic, though not in the same way as others. Their skill in the creation of magical implements and artifice is usually greater than most. This usually exists as a double edged sword for the race as they tend to have a greater supply of even the most basic of magical items, their drive to improve the craft can sometimes be their undoing with some weapons being far too powerful for them to control.

Dwarven societies tend to be monarchies, though generally longer lived heritages than that of human nobilities. This structure and stability of their political hierarchy does mean there are much fewer opportunities for upward mobility in Dwarvey society, though due to the focus on family and heritages most dwarves are happy to carry on the trade of their ancestors with those dissatisfied with their lot being rarer, even more so as these are the dwarves who look to lives outside of their communities. Dwarven Nobility tends to still contain many crafters and artisans of families who have passed down their craft over the years, with their status being easily owed to the sheer value of anything they produce; others may be gifted in the runic magics and artifice. The remaining nobility are usually advisors to the king who help plan and manage the kingdom, as such most of even the nobility of dwarven society is ever working.

**Relations**: While being longer lived this seems to have had very little impact on their culture and mindset and as such unlike elves find themselves generally in friendly relations with humans and other races, with trade with outside lands being very common to import foods and other goods generally uncommon to their mountain environments, while there is almost no end to requests for the expertly crafted goods of the dwarves.

**Type**: Humanoid(Dwarf)

```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("#Races and #Dwarf-Heritages") //if you use tags over folders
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
dv.span("<hr>")
dv.el("h2",""+p.file.name+""); // note title
dv.paragraph(text+"For a Complete Listing of Feats for this hertiage see: [[List of "+p.file.name+" Feats]]")

}
```