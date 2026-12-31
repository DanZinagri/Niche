---
share: true
casting_type: Prepared
spell_source: Formulae Book
casting_implement: Writing Utensil, Paints, Chisels, or similar tools.
casting_ability: Intelligence
---
**Description**: A Diagram Caster is one who blurs the line of the sciences and magics utilizing complex diagrams each with a combination of runes and formulae that help create their magics. Diagram casters are known for their ability to plan ahead as their form of magics are both stable but slow, requiring time to create the diagrams.

**Casting Type**: `= this.casting_type`

**Spell Source**: `= this.spell_source`

**Casting Implement**: `= this.casting_implement`

**Casting Ability**: `= this.casting_ability`

## Effect

A Diagram Caster must draw a diagram on a surface before imbuing it with a spell for later use. By default drawing a diagram takes 1 minute of uninterrupted work to etch, paint, or draw the magical diagram into a single 5ft x 5ft foot square. For every additional 5 feet of length and width added the time is doubled; a 10ft x 10ft taking 2 minutes; 15ft x 15ft taking 4 minutes, and so on. The caster may choose to make a diagram smaller than 5ft x 5ft, though this does not reduce the time required to create the diagram below the base 1 minute. This may be utilized to create diagrams on smaller objects if desired; though this retains the normal limitations of the diagram. If done in combat this is the equivalent of a caster spending 5 AP every round for 10 rounds to draw a single 5ft x 5ft square.

To create a diagram a caster must make a Use Magic Device check with a difficulty of -2 for each point of the BCB of the spell being created as part of the diagram. A caster may always choose to make a routine check for this even in combat. A successful check allows the diagram to be created at the normal speed. For each degree of success beyond this reduces the time required to create the diagram by 1 round, to a minimum of 1 round (A single 5 AP action). For each degree of failure this instead adds one additional round of time to draw the diagram.

Once per round when the caster is injured while creating a diagram, the caster must make a Concentration check as if they were casting a spell (usually with a difficulty of -2 for each point of damage taken, and -1 for each point of the spell’s BCB). Failure causes the caster to lose  Use Magic Device and causes the diagram to require an additional round to be finished.

Once a Diagram has been made the spellcaster may imbue it with a single spell, spending the spell points as normal. This imbue may is done as a free action upon a diagram being completed. Imbuing a spell in this way is treated as if the caster had cast the spell, spending any resources related to the spell, but then putting the spell in a suspended state until the diagram has been activated; though this ignores the usual casting time of the spell, instead effectively making the time required to draw the diagram the new casting time. While the spell points are not spent until the diagram is finished, the spell being imbued must be chosen before the diagram is created. Spells within the diagram may last up to 24 hours before becoming inert.

A creature may identify the spell contained in a diagram by making a Knowledge(Arcana) check against the Use Magic Device check made to create the diagram. Once a diagram is fully created the magical energies make it difficult to disrupt or destroy. To destroy a diagram a creature must either destroy the surface it is etched upon, or use a Dispel Magic effect against it.

As a 2 AP action the caster may touch the diagram activating the spell within the diagram. Creatures and/or objects within the area of the diagram are each targeted by the spell stored within; if the spell targets an area of effect it is only cast once but is cast within the area of the diagram; the spell does not affect any area or creatures outside of the diagram. The caster may activate the diagram while within the area, or while in a square adjacent to the diagram. An area of a diagram is considered to be as tall as it is wide, thus a 5 foot diagram can only affect an area 5 feet high, while a 15 foot diagram may affect things up to 15 feet off the ground.

Once the spell is cast, the diagram is burned away by the magical energies released, and disappears from the surface it was written on.

A caster may have multiple diagrams created at once, but may only have a total number of diagrams active at one time equal to twice his casting ability modifier. Diagrams created beyond this limit instead become inert and harmlessly discharge their magics starting from the oldest diagram still active.

### Benefits

#### First Level Benefits

Diagram Casters gain 2 spells and a talent as spells pre-inscribed into their spell source at first level when they first gain their spell source. In addition Diagram Casters automatically start with Ritual Casting Initiate as a bonus magic feat and may store rituals within their spell source in addition to their normal spells and talents, rather than in a separate ritual book. Diagram Casters begin with Transmute Object ritual already contained within their spell source and may cast this ritual an additional time per day despite the usual limitations of this ritual.

#### Additional Benefits

The magics of a diagram are more carefully constructed than that of other magics and thus more difficult to dispel. When a creature is attempting to dispel a diagram, the caster may use their Use Magic Device skill bonus in place of their SPB check bonus, if it is higher.

A Diagram Caster may use Intelligence in place of Psyche for the purposes of Use Magic Device checks. Should the Diagram Caster already possesses something that would allow them to use Intelligence in place of Psyche for this check they instead gain a +10 bonus to Use Magic Device checks.


### Feats Related to Diagram Casting

```dataviewjs
//let pages = dv.pages('"docs"'); // dv.pages("#daily") if you use tags over folders
let pages = dv.pages("(#Feat and #Magic_Feat  and #Diagram_Casting)") //if you use tags over folders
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