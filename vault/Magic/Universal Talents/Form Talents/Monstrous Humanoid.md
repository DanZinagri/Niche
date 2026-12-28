---
fileClass:
  - Form_Talent
prerequisite: Nature(Essence) Affinity
share: true
keyword: Nature
tags:
  - Magic-Talent
  - Form
benefit: You grant the form of a monstrous humanoid.
Limbs: 1 Head, 2 Arms, Varies
Reach_Progression: Tall
Hands: Yes
Speed: 
Natural_Weapons: 
AC_Adjustment: 
special: Select a single other form talent you qualify for as part of selecting this talent. You must also meet the prerequisites of that talent to select that talent. This talent counts as the selected form talent for the purpose of its effects. You gain the benefits of that form, but in addition to its normal form benefits you also gain 2 Arms and 1 Head if the form did not possess these already. This form also gains hands and a reach progression of tall. Any effect granting this form and traits receives one less trait (to a minimum of 0).
Traits:
---
```dataviewjs
const frontmatter = Object.entries(dv.current().file.frontmatter).map((obj) => {
  obj[0] = obj[0][0].toUpperCase() + obj[0].substr(1).replace(/_/g, ' ');
  return obj;
})

const exclusions = ['Share','Tags','FileClass']

let text = "<table>";
for (let i = 0; i < frontmatter.length; i++) {
  if (!exclusions.includes(frontmatter[i][0]) && frontmatter[i][1] != null) {
  text += "<tr><th>" + frontmatter[i][0] + "</th><td>" + frontmatter[i][1] + "</td></tr>";
  }
  
}
text += "</table>"

dv.paragraph(text)
```