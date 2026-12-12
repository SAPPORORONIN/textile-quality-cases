---
case: "RM-007"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: RM-007 Recycled cotton opening contamination and high short-fiber ratio causing yarn defects

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-007).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "What quality challenges have you hit in sourcing sustainable materials?" | Awareness of new-material risk | Recycled cotton's short fiber rate is an inherent weakness and the contaminants were a supplier process gap, so the two are handled separately |
| "Tell me about a time you stopped a problem before the bulk order was placed." | Prevention, pre-production gates | The development sample was judged not approved, and the bulk order was put on hold |
| "How do you handle a conflict between quality requirements and a marketing claim?" | Cross-functional balance, compliance awareness | The recycled ratio went from 50% to 40%, and the recycled content claim states the actual ratio truthfully |

## 2. 30-second version

"The brand wanted to launch a recycled series T-shirt in a 50% recycled cotton / 50% virgin cotton blend. The first development sample scored 42 points/100 yards on the four-point system against a customer limit of 28; lint shedding after 3 washes was 4.8% against a customer requirement of ≤ 3.0%, and metal wire and button fragments were found. Stratified tracing showed the contaminants came mainly from recycled cotton lots sourced from dark waste garments, and the high short fiber rate is an inherent feature of mechanical opening. I required the supplier to add optical sorting, inline metal detection and a second refining opening pass, then changed the blend to 40:60 and added combing. After the improvements, defects were 18 points/100 yards and lint shedding 2.1%. The cost was a bulk fabric order about 10 weeks late, the recycled cotton ratio dropping from 50% to 40%, and the marketing claim changing with it."

## 3. 2-minute version

### Situation
"This was a recycled series T-shirt in a 50% recycled cotton (from post-consumer garments) / 50% virgin cotton ring-spun blend single jersey, 180 GSM, with 35 tonnes of bulk fabric planned, about 160,000 pcs. Light box inspection of the first development sample, about 500 m, found about 3–8 foreign-colored fiber specks per meter on the white greige, occasional 1–3 mm hard particles, and 2 pieces of metal wire about 5 mm long in the 500 m. It scored 42 points/100 yards on the ASTM D5430 four-point system, over the customer's 28-point limit; cumulative lint shedding after 3 washes by the customer's weighing method was 4.8% against a customer requirement of ≤ 3.0%, and the hand was rough and stiff. The fabric qualification review judged it not approved and put the bulk order on hold."

### Task
"I was responsible for fabric qualification. I had to find where the defects and contaminants came from, find a quality window that could go into production given recycled raw material's inherent weaknesses, and make sure the content label and recycled content claim were truthful."

### Action
1. **Trace the raw material by strata**: I stratified the recycled cotton by source, with virgin cotton as a control. Lot A, from dark sources, had about 1.2% foreign-colored fiber (target < 0.3%), a 38% short fiber rate and 3 button fragments/kg; lot B, from light sources, had about 0.4% foreign-colored fiber and a 32% short fiber rate; virgin cotton had a 14% short fiber rate. The blended yarn's USTER evenness CVm was 18.2%, against 12.5% for all-virgin yarn and a customer target of ≤ 14%. The conclusion was that contaminants came mainly from lot A, and the unevenness was driven by the short fiber rate.
2. **Check the supplier's process**: waste garments were sorted only by broad color category, not by fiber content, so dark polyester and acrylic fibers got mixed in; the pre-processing line had no automatic optical sorting and relied on people picking out buttons and pulls; the opening line had no inline metal detector; and there was only one blade-type opening pass, with no second refining pass.
3. **Require the supplier to fix it**: add near-infrared (NIR) optical sorting, with manual sorting only as a supplement; add an inline metal detector at the opening line exit (ferrous ≤ 1.5 mm, non-ferrous ≤ 2.0 mm), stopping the line and removing anything detected; and add a sawtooth-type refining opening after the first pass.
4. **Tighten incoming inspection**: foreign-colored fiber ≤ 0.3% (visual count on 5 samples of 10 g per lot); short fiber rate (< 12.7 mm) ≤ 25% (HVI); every lot through a metal detector, rejected on any detection; 1 kg per lot hand-checked for hard contaminants, rejected on any find.
5. **Adjust spinning and label truthfully**: the blend went from 50:50 to 40:60, with a combing pass added after carding to remove short fibers, lowering sliver yield by about 8%. The fiber content label follows 16 CFR 303, and the recycled content claim under the FTC Green Guides (16 CFR 260) truthfully says "40% recycled cotton", not a vague "recycled series".
6. **Verify and lock in the gates**: two improved lots of recycled cotton (2 tonnes each) were spun, knit, dyed and finished under the new process for verification. Recycled cotton fabric qualification now always includes the four-point score, lint shedding, CVm evenness, foreign-colored fiber ratio and metal detection records; recycled cotton supplier qualification adds an on-site inspection of the opening line; and the recycled content claim and fiber label are finalized after Compliance review."

### Result
"After the improvements, four-point defects were 18 points/100 yards, lint shedding 2.1%, CVm evenness 13.8% and foreign-colored fiber 0.18%, with no metal contaminants found in the 2,000 m of fabric verified, all meeting requirements. The cost: the bulk fabric order went out about 10 weeks later than planned, with the time spent on the supplier retrofitting the opening line, commissioning the second opening equipment and two verification lots; the recycled cotton ratio dropped from 50% to 40%, so the marketing claim had to change; recycled cotton's unit price rose about 15% (about +$0.30/kg) from sorting and refining opening, while 40:60 yarn costs about $0.10/kg less than 50:50, so the two roughly offset; and the combing yield loss was absorbed by the spinning mill in its pricing."

## 4. Follow-up questions and answer points

### 1. "Can supplier fixes solve the high short fiber rate?"
- Not fully. Mechanical opening itself cuts fibers, which is an inherent feature of recycled cotton.
- What you can do is reduce ultra-short fibers: add a sawtooth second refining opening, tighten the incoming short fiber rate to ≤ 25%, and add combing in spinning; and lower the recycled cotton ratio to 40% to improve cohesion.
- So this case handled the contaminants (a supplier process gap that can be corrected) separately from the short fiber rate (an inherent weakness that can only be controlled).

### 2. "Why not just switch to lot B from light sources and skip changing the supplier's process?"
- Lot B's foreign-colored fiber was about 0.4%, still above the 0.3% target, and its 32% short fiber rate was also clearly higher than virgin cotton.
- The root causes of the metal wire and hard contaminants were no optical sorting in pre-processing and no metal detection on the opening line, and switching source lots doesn't close those process gaps.

### 3. "Could Marketing accept the recycled ratio going from 50% to 40%?"
- It's a trade-off between quality and the selling point, and you should state it plainly: 40:60 is to improve evenness and cohesion.
- The key is a truthful claim: the content label follows 16 CFR 303, and the recycled content follows the FTC Green Guides as "40% recycled cotton", not a vague "recycled series", finalized after Compliance review.

### 4. "There were several improvements. How do you know which one worked?"
- In this case, verification put the supplier fixes, the 40:60 ratio and combing in together, running two improved lots of 2 tonnes each through the full process to see whether the final metrics passed.
- The case didn't separate out each measure's contribution, so don't make up how much each one improved things.

### 5. "Metal wire was found only twice in 500 m. Why take it so seriously?"
- The metal wire came from zipper teeth fragments and metal-core sewing thread, and the root cause was that the opening line had no inline metal detection, so metal went straight into the opening machine.
- So we required an inline metal detector at the opening line exit, with every lot going through a detector and rejected on any detection; no metal contaminants were found in the 2,000 m verified.

### 6. "Costs went up. What did Purchasing think?"
- Recycled cotton's unit price rose about 15% (about +$0.30/kg), but 40:60 yarn costs about $0.10/kg less than 50:50, and the case's judgment is that the two roughly offset.
- The combing yield loss of about 8% was absorbed by the spinning mill in its pricing. The real cost was time: the bulk order went out about 10 weeks late.

## 5. Common mistakes

- **Calling customer limits regulations**: 28 points/100 yards, 3.0% lint shedding and CVm ≤ 14% are customer requirements; 16 CFR 303 governs the fiber content label and the FTC Green Guides (16 CFR 260) govern the recycled content claim, and the two aren't the same thing.
- **Treating the short fiber rate as the supplier's fault**: a high short fiber rate is an inherent feature of mechanical opening that can only be controlled, not fully removed; the contaminants are the supplier process gap.
- **Being vague about where the contaminants came from**: contaminants came mainly from lot A from dark sources, and the unevenness was driven by the short fiber rate. Keep those two lines separate.
- **Splitting out the effect of each measure**: the case only verified the combined result, with no data on each measure's contribution.
- **Talking only about results, not the cost**: the order about 10 weeks late, the recycled ratio down to 40%, the marketing claim changed and the raw material price up. Bring all of these up yourself.

## 6. Debrief: if I did it again

- Recycled cotton supplier qualification should have included an on-site inspection of the opening line from the start (optical sorting, metal detector, second refining opening), rather than waiting for a development sample to fail to find the process gaps.
- Recycled cotton fabric qualification should have made the four-point score, lint shedding, CVm evenness, foreign-colored fiber ratio and metal detection records required tests from the start, instead of relying on light box inspection to find contaminants.
- The recycled ratio and recycled content claim should be reviewed with Marketing and Compliance early in development, to avoid changing the marketing claim after quality adjustments.
