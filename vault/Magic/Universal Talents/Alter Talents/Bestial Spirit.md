---
fileClass:
  - Talent
prerequisite: Nature(Essence) Affinity
share: true
keyword: Nature
tags:
  - Magic-Talent
  - Alter-Talents
benefit: "You may add the following traits:<br><br>- Ferocity: The target may stay conscious and continue to fight when at negative hit points, but loses 1 hit point per round they do so.<br>- Rend: The target must possess claws. The target gains the a rend attack. No more than once per round, may deal damage equal to 1 claw + 1-1/2 times their Strength modifier when successfully striking a target with 2 or more claw attacks in the same round.<br>- Roar: The target may roar, howl, growl, or make other threatening vocalizations as a 3 AP action to attempt an Intimidate check to demoralize all foes within 30 feet that can hear the sound. This trait may be taken a second time to reduce this to a 3 AP action.<br>- Speak with Animals: The target gains the ability to speak with and understand animals and vermin.<br>- Trip: Choose one natural attack the target possesses. The target gains the trip universal monster ability, and may attempt a trip combat maneuver as a free action that does not provoke an attack of opportunity when they successfully hit with that attack. The creature is not tripped in return if the attempt fails by four degrees or more. You may take this trait multiple times, but only once per natural attack.<br>- Powerful Charge: Choose one natural attack the target possesses. When charging, that attack deals damage as if it were one size larger and receives 1-1/2 times the target’s Strength bonus to damage instead of 1x.<br>- Push/Pull: Choose one natural attack the target possesses. On a successful attack against a creature of equal or smaller size, the target may attempt a reposition combat maneuver as a free action that does not provoke an attack of opportunity."
special:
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