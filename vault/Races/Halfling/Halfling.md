---
share: true
title: Halfling
---
## Description

**Physical Description**: Halflings are a much smaller race, usually around 3 feet in height. Halflings seem odd to other races, preferring to walk barefoot, which exposes the tufts of hair on the top of their broad feet. Other than this halflings look a decent bit like smaller humans, with their other notable feature being their pointed ears, though generally similar size to a human’s rather than being long like an elf.

**Society**: Halfings tend to live in small villages rather than cities, keeping to a quieter farming life. Some halflings exist within human societies as well, living out their lives within the cities. Halflings live in an odd balance of being both the type to seek out peace and quiet and causing mischief; usually of the harmless variety, but their small stature and penchant for trouble can lead them quickly into a life of thievery in the large cities.

**Relations**: To this adaptability halflings tend to live in relative harmony with other races, generally capable of having a connection to both nature and civilization. As such it is not uncommon for even a halfling village to be under the rule of another kingdom, simply left alone or traded with for their quality crops, and not much more.

**Type**: Humanoid(Halfling)

```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("#Races and #Halfling-Heritages") //if you use tags over folders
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