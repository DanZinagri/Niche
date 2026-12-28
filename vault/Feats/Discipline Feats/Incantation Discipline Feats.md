---
share: true
---
Incantation discipline feats are representative of the spoken components of magic that make up the parts of casting a spell. A character may only have one Incantation Discipline feat.

```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("(#Feat and #Discipline-Feat and #Incantation-Feat  )") //if you use tags over folders
// Loop through pages


for (let p of pages.sort(p => p.file.name, 'asc')){
  // dv.paragraph("<br>")  
  const frontmatter = Object.entries(p.file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
     return obj;
})
let title = p.file.name;
for (let i = 0; i < frontmatter.length; i++) {
  if (frontmatter[i][0] == 'Feat type') {
   title = title + " (" + frontmatter[i][1] + ")"
  }
  }
const exclusions = ['Share','Tags','FileClass','Feat type']

let text = "";
dv.el("h3",title);
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  dv.paragraph("<b>" + frontmatter[i][0] + "</b>:    " + frontmatter[i][1] + "<br>");
  }
  
}
}
```