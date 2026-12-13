---
case: "APP-014"
version: "1.0.3"
updatedAt: "2026-12-12"
---
# STAR Script: APP-014 Lightweight crepe skirt: improving opacity

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-014).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you found a quality problem in consumer reviews and return data and drove an improvement." | Post-launch data analysis, defining the problem | Cross-analyzed returns by color to show it was a fabric construction problem, not a color problem |
| "When a product's selling point conflicts with a functional requirement, how do you decide?" | Technical trade-offs, cross-functional communication | Used a DOE to find the balance between the "lightweight" positioning and the coverage an unlined skirt needs |
| "Have you used DOE? How did you choose the final option?" | Experiment design, basis for decisions | Opacity meets target + hand-feel score acceptable, rather than picking the option with the best single number |

## 2. 30-second version

"A lightweight crepe A-line mini skirt had a quality return rate of about 6.8%, and about 60% of that was about see-through fabric and fabric feel. You could see through even the dark colors. The fabric measured only 68 g/m², with opacity of about 58%, below the industry's acceptable threshold of about 75% for unlined bottoms. I ran a 3-factor DOE on weight × warp density × weft density and picked 90 g/m² at 80 x 64, which reached 78% opacity, and we added fabric thickness information and a slip suggestion to the product page. 8 weeks after launch, the quality return rate fell to 3.5%. The cost was about 8% more on the fabric price, and the hand-feel score dropped from 4.2 to 3.8 (on a 5-point scale)."

## 3. 2-minute version

### Situation
"This was a 100% polyester crepe A-line mini skirt positioned as 'lightweight', with no lining. It had about 308 reviews and an overall rating of 4.38/5.0, but 14 reviews centered on see-through fabric: you have to buy a slip separately to wear it, even navy and black don't hide the outline of underwear, and it shows through indoors without sunlight. The quality return rate was about 6.8%, and about 60% of that was related to see-through fabric or fabric feel."

### Task
"I had to bring the fabric's coverage up to an acceptable level while keeping as much of the crepe's light hand as possible, and cut the returns caused by see-through fabric."

### Action
1. **First separate a color problem from a fabric problem**: we pulled the returns marked 'quality problem' and cross-analyzed them by color. Among each color's quality returns, the share mentioning see-through or thin was 78% for white/beige, 61% for navy/dark green and 48% for black. Dark colors were clearly see-through too, so the problem was the fabric construction, not just how dark the color was.
2. **Measure the fabric**: weight was 68 g/m², while similar lined crepe skirts usually use 95–120 g/m². Construction was 68 x 52 ends and picks per inch, on the loose side. Opacity was about 58%, below the industry's acceptable threshold of about 75% for unlined bottoms. The root cause was low weight and too little fabric density, combined with a poor fit between the 'lightweight' positioning and an unlined design.
3. **Run a 3-factor DOE**: weight at 80 / 90 / 100 g/m², warp density at 72 / 80 ends per inch, and weft density at 56 / 64 picks per inch, for 12 fabric samples in total. We tested opacity per AATCC 224 and ran a blind hand-feel rating with a 10-person panel (on a 5-point scale). The goal was opacity of at least 75% while keeping the crepe's hand and drape.
4. **Choose on both measures**: 90 g/m² at 80 x 64 gave 78% opacity with a hand-feel score of 3.8. The 100 g/m² option gave 85% opacity, but hand feel dropped to 3.2, which moved away from the 'lightweight' positioning. So we chose 90 g/m² at 80 x 64.
5. **Supporting measures**: the product page added a fabric thickness description and a 'we suggest wearing a slip with this lightweight style' note, and light colors got an extra 'may be somewhat see-through' note. Adding a lining to light colors became a long-term evaluation item, at an extra cost of about $1.20/pc."

### Result
"8 weeks after the new fabric lots launched, the quality return rate fell from 6.8% to 3.5%, the share of reviews mentioning see-through or thin fell from about 4.5% to 1.2%, and the fabric measured 78% opacity, meeting the 75% target. The cost was about 8% more on the fabric price, and the hand-feel score dropped from 4.2 to 3.8 (on a 5-point scale). We also chose to give up the 100 g/m² option with higher opacity, because it would have sacrificed the lightweight positioning. A lining for light colors is still only an evaluation item and hasn't been implemented."

## 4. Follow-up questions and answer points

### 1. "How do you prove it was the fabric and not light colors just being see-through?"
- Look at the cross-analysis by color: among each color's quality returns, the share mentioning see-through or thin was 78% for white/beige, 61% for navy/dark green and 48% for black. Darker colors reduce it, but black was still at 48%. Color alone couldn't bring it down.
- The mechanism: dark dyes can only reduce light passing through the yarn itself. They do nothing about light passing straight through the gaps between yarns. With big gaps between the yarns, light goes straight through, so what had to change was weight and density.

### 2. "The 100 g/m² option had 85% opacity. Why not pick it?"
- The goal was opacity of at least 75%, and 90 g/m² at 80 x 64 already reached 78%, above the threshold.
- The 100 g/m² option dropped hand feel to 3.2, moving away from the 'lightweight' selling point. The 90 g/m² option scored 3.8 and still kept the crepe's light drape. We chose the point where both measures were acceptable, not the one with the highest single number.

### 3. "Where does the 75% threshold come from? Is it a regulatory requirement?"
- It isn't a regulation. The case calls it the industry's acceptable threshold of about 75% for unlined bottoms, an industry reference value, and this project set it as the DOE target.
- The test method was AATCC 224 (D65 light source, single-layer specimen, spectrophotometer). Keep the threshold and the test method separate when you talk about it.

### 4. "Why not just add a lining?"
- A lining changes the product's construction and adds about $1.20/pc, so it became a long-term evaluation item for light colors rather than going in straight away.
- We fixed coverage in the fabric itself first, then used product page notes to manage consumer expectations.

### 5. "Returns fell from 6.8% to 3.5%. Was that all the fabric change?"
- The product page notes were a supporting measure, and the case didn't separate their contribution from the fabric upgrade's, so don't say it was all the fabric.
- What can be attributed directly to the fabric is the measured opacity going from 58% to 78%. The return rate and the share of reviews mentioning it are the combined effect, over an observation period of 8 weeks after launch.

### 6. "How did you get the hand-feel scores, and are they reliable?"
- A blind rating by a 10-person panel on a 5-point scale: 4.2 for the original, 3.8 for the chosen option and 3.2 for the 100 g/m² option.
- It's a subjective rating with a small sample, so we only used it to compare options against each other, not as an absolute standard.

## 5. Common mistakes

- **Calling 75% a regulation or a customer requirement**: in the case it's a reference value for the industry's acceptable threshold on unlined bottoms. AATCC 224 is a test method, not a limit.
- **Saying 60% is the share of all returns**: about 60% is the part of quality returns related to see-through fabric or fabric feel, not of total returns.
- **Saying "just dye it darker"**: the key finding in this case is exactly that dark colors can't fix see-through caused by construction.
- **Only talking about the opacity gain and skipping the cost**: about 8% more on the fabric price, hand feel down from 4.2 to 3.8, and giving up the 100 g/m² option. Bring these up yourself.
- **Saying the lining was implemented**: adding a lining to light colors is only a long-term evaluation item.
- **Crediting the whole drop in returns to the fabric**: the page notes were a supporting measure, and the two weren't evaluated separately.

## 6. Debrief: if I did it again

- The conflict between the "lightweight" positioning and an unlined design should have been caught with a coverage assessment in development, with opacity as a fabric release criterion for unlined bottoms, rather than found in reviews after launch.
- Looking only at weight and hand feel isn't enough when choosing a fabric; construction has to be assessed too. Similar lined styles use 95–120 g/m², and that comparison could have been made at sampling.
- If the page notes and the fabric upgrade had launched at different times, or been compared across channels, we could have measured each measure's effect separately.
