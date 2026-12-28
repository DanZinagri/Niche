---
share: true
title: Scalekin
---
## Description

**Physical Description:** Scalekin are a race of reptilian humanoids. They have various traits which can be wildly different depending on their heritage and tribe or clan, but a common thread that runs through all scalekin is that they all proudly claim to be true descendants of dragons.

**Society:** Scalekin society is strongly familial and usually matriarchal. Scalekin have strong ties to tradition and, although many of the younger generation are hot-headed and brash, they pay deference and respect to the wiser elders. Although scalekin usually focus on their role and their task, the close-knit structure of scalekin societies encourages them to rely on each other as part of one large family.

**Relations:** Scalekin tend to form close-knit communities even within other societies. As such, scalekin are often looked at with suspicion by other races for being secretive and reclusive. Because of this, earning the trust of a scalekin is often difficult for other races but once it is they are welcomed as family with all the privileges, and responsibilities, that entails.

**Type:** Humanoid(Scalekin)
```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("#Races and #Scalekin-Heritages") //if you use tags over folders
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