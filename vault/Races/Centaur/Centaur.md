---
title: Centaur
share: true
---

## Description

**Physical Description**: Centaurs are part man and part horse, their skin tones typically appearing deeply tanned but similar to the humans who occupy nearby regions, while their lower bodies borrow the colorations of local equines. Centaur hair and eyes trend toward darker colors and their features tend to be broad, while the overall bulk of their bodies is influenced by the size of the horses their lower half resemble. The average centaur stands over 7 feet tall and weighs upward of 2,000 pounds, there are vast regional variations, from lean plains-runners to burly mountain hunters.

**Society**: While the majority of centaurs still live in tribes roaming vast plains or the fringes of eldritch forests, many have abandoned the isolationist ways of their ancestors to walk among the more cosmopolitan cities of the world. In some areas of the world centaurs have their own civilization similar to that of other great human empires, though this tends to be limited to cities built near or on mountains, making them fairly isolated from the rest of the world.

**Relations**: Aloof with other races and at odds even with their own kind, the centaurs are an old race only slowly coming to accept the modern world. Within some of the civilizations other races generally are not restricted from entering, though may not directly feel welcome, through a combination of its people, and the larger sized nature of their architecture being less accommodating towards the more average sized humanoids.

**Type**: Monstrous Humanoid(Centaur)

**Race Feature**: Unless otherwise specified all centaurs gain Undersized Weapons(short) and Quadruped(2).
```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("#Races and #Centaur-Heritages") //if you use tags over folders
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