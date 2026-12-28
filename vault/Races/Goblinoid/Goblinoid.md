---
title: Goblinoid
share: true
---

## Description

**Physical Description**: Goblinoids are a varied race and thus their physical appearance can fairly drastically change from the small goblin to the large and muscular orc. While related one may not think the orc and goblin have the same origin, and as a result it is uncertain the origin of the race, but the name of goblinoid emerged due to the prevalence of goblins compared to orcs.

**Society**: Goblinoids commonly are very tribal in nature, and rarely forming their own kingdoms. Regardless they tend to hold strength above all else, with the ruler usually being the strongest of them, fighting to prove their worth to lead. Goblinoids tend to settle their disputes with either threats or displays of might, making their interactions with other races difficult; though the smaller races of goblin tend to employ more underhanded methods to make up for their lack of strength compared to other races; though still within their own groups might makes right.

Some goblinoids do reside outside of these systems and live amongst other races, though rare, and more common for those of mixed race, rather than full blooded goblinoids. The goblinoids who do live amongst human or other societies tend to find themselves in various roles depending on their heritage; with Orcs finding more roles in combat and labor positions, while goblins might find more in subterfuge and merchant roles.

**Relations**: Dwarves and Elves tend to have a bitter history with Goblinoids, leading to mutual hatred between these races. Humans and Halflings have also had histories with being invaded by Goblinoids, though this is usually for specific kingdoms rather than the races as a whole.

**Type**: Humanoid(Goblinoid)
```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("#Races and #Goblinoid-Heritages") //if you use tags over folders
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