---
case: "RM-016"
version: "1.0.0"
updatedAt: "2026-12-12"
---
# STAR Script: RM-016 Process improvement for low finished weight of combed cotton single jersey

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-016).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time you used data to drive a process improvement." | Stratified analysis, process control | Stratifying by stenter width and knitting machine found two main causes: stretched width and long loops |
| "How do you handle two spec requirements that contradict each other?" | Cross-functional coordination | Weight and cuttable width conflicted, so the customer, mill and garment factory were brought together to change the marker |
| "Minor non-conformances keep coming up but there are no complaints. What would you do?" | Quality awareness, disposition logic | A concession is only a disposition, not a fix; you have to go back to the process to find the cause |

## 2. 30-second version

"On the combed cotton jersey for a basic T-shirt, the customer spec for weight was 150 g/m² ± 5%. Over 40 consecutive lots at the garment factory's incoming inspection, the average of lot means was only 143 g/m², and 14 lots were below the 142.5 lower limit. Stratifying by stenter width and knitting machine, I found the main causes were the stenter width being stretched to 72 in to meet a 70 in cuttable width, plus long loops on 9 circular machines; fine yarn was a secondary factor. After single-factor trials confirmed it, loop length was rechecked machine by machine every shift, the stenter width changed to 68 in, and the garment factory moved to a 66 in marker. Over 50 consecutive lots after the change, the mean was 151 g/m², all within spec, and width shrinkage after washing improved too. The cost was about 5% more fabric by weight per T-shirt and slightly lower marker efficiency, after 13 earlier lots had been accepted under concession and 1 rejected."

## 3. 2-minute version

### Situation
"The fabric was 100% combed cotton single jersey, Ne 30/1 ring-spun yarn, open-width finished, finished weight 150 g/m², for basic T-shirts. Knitting and dyeing-finishing were at the same mill, and the T-shirts were sewn by another garment factory. The customer's fabric spec (a customer requirement, not a legal one): weight per ASTM D3776, tested after 24 h conditioning per ASTM D1776, 5 specimens per lot, 142.5–157.5 g/m²; after 3 washes per AATCC 135, both length and width change ≥ -5%. Over 40 consecutive fabric lots at the garment factory's incoming inspection, the average of lot mean weights was 143 g/m², range 139–147, with 14 lots below the lower limit. The T-shirts felt thin, but it hadn't caused any return incident."

### Task
"I had to find why the weight was low and keep fabric lots stable within spec, rather than releasing them with a concession every time."

### Action
1. **Disposition the failing lots first**: 13 lots at 140–142.4 g/m² were accepted under a written customer concession, with a 3% deduction from the mill under the contract; 1 lot at 139.4 g/m² was rejected and returned, and the mill moved it to another customer's order with a lower weight spec, labeled at its actual weight.
2. **Stratify by stenter width**: of the 40 lots, 26 were set at 72 in, averaging 141.6 g/m²; 14 were at 68 in, averaging 145.6 g/m². The reason was that the garment factory's marker required a 70 in cuttable width, so the mill stretched the width to 72 in, while this construction relaxes naturally to about 68 in at 150 g/m². Stretching leaves fewer loops per unit area, so weight drops, and it also leaves width shrinkage to show up in laundering.
3. **Measure yarn length machine by machine**: a yarn length meter measured yarn length per 100 needles on all 24 circular machines, converted to loop length against a target of 2.85 ± 0.03 mm, and 9 machines were at 2.90–2.96 mm. The positive feed tape pulleys had been adjusted with nobody rechecking, so loops were too long and the fabric was more open. Yarn sampled at Ne 30.2–30.8, about 0.7–2.7% on the fine side, corresponding to weight about 1–3% low, which was listed as a secondary factor.
4. **Confirm with single-factor trials**: one greige roll split into 3 lengths, changing only the stenter width: 72, 70 and 68 in gave weights of 143, 147 and 151 g/m², and width change after 3 washes of -4.8%, -3.9% and -3.0%, with 72 in already close to the limit. On the same circular machine and yarn lot, loop lengths of 2.95 and 2.85 mm set at 68 in gave weights of 146 and 151 g/m².
5. **Change the process and the rules**: loop length is rechecked on every machine every shift, and outside 2.85 ± 0.03 mm the feed pulleys are adjusted and recorded; the stenter width is set at 68 in from weight and relaxed width, with compactor overfeed, and width and weight recorded together; the garment factory's cuttable width changed from 70 in to 66 in with new markers; and every incoming yarn lot is tested for count, with lots deviating by more than ±1.5% allocated separately."

### Result
"Over 50 consecutive fabric lots after the change (about 3 months), the average of lot mean weights was 151 g/m², range 147–155, with all 50 lots within spec; width change after 3 washes improved from -3.6% to -4.9% to -2.8% to -3.6%, further from the limit. Before and after used the same mill, the same yarn supplier and the same lab, with the same method and conditioning. The cost: fabric is priced by the kilogram, so with weight back at the midpoint each T-shirt uses about 5% more fabric by weight; the narrower cuttable width lowered marker efficiency slightly, and this cost was shared after negotiation among the customer, the mill and the garment factory. Before the change, 13 lots had been accepted under concession and 1 rejected."

## 4. Follow-up questions and answer points

### 1. "The weight was only a bit low and there were no returns. Why put effort into fixing it?"
- 14 lots fell below the customer's lower limit and were released under concession, each needing written customer agreement and a 3% deduction from the mill under the contract. That isn't sustainable.
- And while the weight was low, width shrinkage after washing was already close to the -5% limit, with the single-factor trial at 72 in giving -4.8%. Without a fix, the next problem might well have been shrinkage over the limit.

### 2. "How did you know it was the stenter width and not the yarn?"
- The stratified data: the 26 lots at 72 in averaged 141.6 and the 14 lots at 68 in averaged 145.6 g/m², so with different widths the weight difference was clear.
- The yarn was about 0.7–2.7% fine, which by the case can only explain weight about 1–3% low, so it was listed as a secondary factor, not the main cause.
- Then a single-factor trial confirmed it: same greige roll, only the width changed, and going from 72 to 68 in took weight from 143 to 151 g/m².

### 3. "Why not keep the 72 in width and just shorten the loops? Then the garment factory wouldn't need to change its marker."
- Stretching the width itself both pushes weight down and leaves shrinkage for laundering: at 72 in, width change after washing was -4.8%, too close to -5%. Adjusting only the loops doesn't solve the shrinkage risk.
- The underlying problem was that the weight and cuttable width requirements contradicted each other. So it had to be brought out and solved together with the customer and the garment factory, which moved to a 66 in marker.

### 4. "The garment factory changed its marker and uses more fabric per piece. Who bears that cost?"
- Fabric is priced by the kilogram, and with weight back at the midpoint, each T-shirt uses about 5% more fabric by weight; the narrower cuttable width also lowers marker efficiency slightly.
- That was shared after negotiation among the customer, the mill and the garment factory. The case doesn't record a specific amount, so don't make one up on the spot.

### 5. "5 specimens per condition in the single-factor trials. Is that enough to draw a conclusion?"
- The trials were only to confirm direction and magnitude, not a basis for release.
- Effectiveness rests on 50 consecutive fabric lots after the change: a mean of 151 g/m², range 147–155, all within spec, with the same mill, yarn supplier and lab, and the same measurement method and conditioning before and after.

### 6. "What happened to those 14 failing lots?"
- 13 lots at 140–142.4 g/m² were accepted under a written customer concession, with a 3% deduction from the mill under the contract.
- 1 lot at 139.4 g/m² was rejected and returned, moved to another customer's order with a lower weight spec and labeled at its actual weight, not just relabeled and released.

### 7. "Why did yarn length drift? How do you stop it happening again?"
- The positive feed tape pulleys were adjusted without rechecking, and the mill set yarn length only at machine start-up with no check by shift, so 9 of the 24 machines drifted to 2.90–2.96 mm.
- Now every machine is rechecked with a yarn length meter every shift, and outside 2.85 ± 0.03 mm the feed pulleys are adjusted and recorded.

## 5. Common mistakes

- **Calling the customer spec a regulation**: 150 g/m² ± 5% and ≥ -5% after washing are both the customer's fabric spec, not legal requirements.
- **Getting main and secondary causes backwards**: the main causes are the stenter width stretched to 72 in and long loops on 9 circular machines; fine yarn count is a secondary factor.
- **Presenting "the average of lot means" as single-lot data**: 143 and 151 g/m² are both averages of many lot means, with single-lot ranges of 139–147 and 147–155.
- **Calling shrinkage a cost**: width shrinkage after washing improved at the same time; the real cost was about 5% more fabric by weight per piece and slightly lower marker efficiency.
- **Saying the concessions "solved it"**: concessions and the rejection were dispositions of lots already produced; the problem was solved by process improvements to width, yarn length and marker.
- **Talking only about results, not the cost**: more fabric used, lower marker efficiency, 13 lots under concession and 1 rejected. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The weight and cuttable width requirements contradicted each other, and for a long time nobody took it up with the customer and garment factory. Spec conflicts should be put on the table early, rather than leaving the mill to stretch the width to make it work.
- Stenter width should have been set from weight and relaxed width from the start, and recorded together with weight, rather than set only by the width requirement.
- Rechecking yarn length by shift should have been routine control; setting it only at start-up meant drift after pulley adjustments wasn't found until the garment factory's incoming inspection.
