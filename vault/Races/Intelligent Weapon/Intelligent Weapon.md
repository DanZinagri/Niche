## Description

You are a weapon created with sentience either on purpose or as a failed experiment. As a result Intelligent weapons tend to be rare and have no society of their own, usually choosing to bond themselves to an individual rather than risk revealing themselves to the world at large.

**Race-Feature**: At first level, you must pick the form of a weapon that you are proficient with. Your weapon form is always treated as a common weapon with no special materials, you are treated as this weapon for the purposes of being wielded and enhanced by weapon enhancement gems and seal; and a Intelligent weapon may pay the gold cost for reforging to become a higher quality of masterwork, but the process is harrowing and inflicts 1d4+1 Endurance damage upon completion each time it is performed. You are not treated as wielding yourself and do not have a natural reach, the ability to hold/weild items, wear/manipulate magic items, or don armor.

Unlike objects, an Intelligent Weapon does not have a hardness and does not take damage as an object. You are not treated as an object for the purpose of effects that target an area. Movement based effects (such as reposition maneuvers and teleportation effects) that affect the creature wielding you also move you along with them, though you suffer no other effects of these abilities unless you were also a target. This movement does not provoke attacks of opportunity for the Intelligent Weapon. When wielded, Intelligent Weapons cannot be sundered as an object and instead are simply targeted by attacks as a separate creature. An intelligent weapon who is not wielded cannot move on their own and are treated as helpless for the purposes of determining their AC, unless they obtain the ability to move themselves through another source (such as a spell).

An Intelligent Weapon may be targeted as an object for spells and abilities that target objects for the purposes of effects that affect a weapon; though spells and abilities that repair objects may not be used to heal Intelligent Weapons.

You lose the benefits and penalties of this trait while under a polymorph effect. Intelligent weapons may not be selected by the mixed blood feat, nor may any other race select Intelligent Weapon feats.

**Type**: Construct(Living)
```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("#Races and #Intelligent-Weapon-Heritages") //if you use tags over folders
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