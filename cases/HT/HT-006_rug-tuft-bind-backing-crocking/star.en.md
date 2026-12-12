---
case: "HT-006"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-006 Tufted rugs: tuft pull-out, powdering backing adhesive and wet-crocking color transfer

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-006).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Customer complaints mixed several symptoms together. How did you take them apart?" | Separating failure modes, stratified verification | Pile loss, backing powdering and wet-mop color transfer tested separately, not lumped together as "shedding" |
| "Tell me about a time you separated the primary cause from the secondary cause." | Root cause analysis, letting data speak | Stratified by tufting machine × adhesive lot, then a lab separation test splitting add-on from cure |
| "A cost-cutting formula change caused a problem. How did you deal with stock and work out the loss?" | Disposition decisions, cost and recovery | Re-baking can't add missing adhesive, so 6,500 rugs were downgraded; about $234,640 borne by the rug mill |

## 2. 30-second version

"A 5×8 ft polyester short cut-pile rug, an order of 24,000 rugs, shed pile under vacuuming, powdered from the back and transferred color when dark shades were wet-mopped after launch, with a quality return rate of 4.1%. Tuft bind was only 1.9 lbf against a customer requirement of 3.0, and dark blue wet crocking was only grade 1–2. I stratified by tufting machine and adhesive lot and confirmed the primary cause was low adhesive solids after cost cutting plus a too-cool last oven zone, the secondary cause was yarn feed tension variation on machine No. 1, and the color transfer was insufficient washing of dark shades. After correction, tuft bind was 4.1 lbf and wet crocking grade 3–3.5, and 16 CFR 1630 flammability testing was redone. The cost was 6,500 rugs in stock downgraded and a loss of about $234,640 (actual cost basis, with sold-goods returns at FOB), borne by the rug mill, and shipments only resumed in week 9."

## 3. 2-minute version

### Situation
"The product was a 5×8 ft polyester short cut-pile rug, an order of 24,000 rugs, $1.2M in goods value. After launch there were three kinds of complaint: pile loss under vacuuming, powder from the backing, and color transfer when wet-mopped, with a verified quality return rate of 4.1%. Tuft bind per ASTM D1335 was only 1.9 lbf (8.5 N) against a customer requirement of 3.0 lbf (13.3 N), which matches the common floor for residential cut-pile carpet. Dark blue rated only grade 1–2 for wet crocking per AATCC 165, with visible staining on the cleaning cloth."

### Task
"I had to separate three independent failure sources, tufting, backing adhesive and dyeing, and find the root cause of each; decide what to do with the stock; and, once the adhesive formula and cure process had to change, confirm that 16 CFR 1630 compliance wasn't affected."

### Action
1. **Containment**: the two high-risk colors, dark blue and forest green, were quarantined, and samples were taken by tufting machine, adhesive lot and oven shift.
2. **Separate the failure modes**: dry vacuuming, wet mopping, flexing and backing powdering were tested separately, and pile height, tuft density, primary backing tension, adhesive add-on, oven temperature profile and residual moisture were analyzed together.
3. **Stratify to find primary and secondary causes**: four strata of tufting machine × adhesive lot, 3 rugs per stratum and 10 tufts per rug. The cost-reduced formula gave 1.6 lbf on machine No. 1 and 2.2 lbf on machine No. 2, and the pre-cost-reduction formula gave 2.9 and 3.6 lbf. The adhesive formula accounted for about 1.35 lbf and yarn feed tension for about 0.65 lbf, so the adhesive was the primary cause. Measured dry adhesive weight with the cost-reduced formula was 590–640 g/m² against a design value of 750, and fabric in the last oven zone was only 112–118 °C, where the adhesive supplier requires 130 °C or more.
4. **Split add-on from cure**: adhesive was applied in the lab to the same roll of machine No. 2 greige. The cost-reduced formula reached only 2.7 lbf even fully cured, while the pre-cost-reduction formula gave 3.0 lbf on the bulk oven profile and 3.8 lbf fully cured. Both mattered, and add-on mattered more.
5. **Correct it**: adhesive solids were increased, the effective oven temperature and line speed were reconfirmed by measurement, and cross-sections confirmed a continuous adhesive layer. Yarn feed tension and primary backing feed on machine No. 1 were calibrated, and pile height and tuft density went on control charts. Dark shades got added reduction clearing and soaping end-point control.
6. **Compliance review**: this rug has one side over 6 ft and an area of 40 sq ft, which puts it in the carpet scope of 16 CFR 1630. With the adhesive formula and cure process changed, the 16 CFR 1630 pill-test prototype was redone and the GCC updated.
7. **Deal with the stock**: the 6,500 rugs in stock came from 9 cost-reduced adhesive lots, and 3 rugs per lot gave tuft bind of 1.5–2.4 lbf, all failing, with dry adhesive weight of 580–650 g/m². Re-baking can't add the missing adhesive, finished rugs are already edged and bound and can't go back on the coating line, and hand-coating would be uneven and would change the construction the 1630 test covers, so they were downgraded with labels removed. Tracing by adhesive lot showed that the roughly 17,500 sold and 6,500 in stock all used the cost-reduced formula except 2 lots from early production, and had shipped under the original GCC without the 1630 prototype test being redone. A third party retested retained samples from 2 cost-reduced lots, and all 8 specimens in each set passed (1630.3 requires at least 7 of 8 to pass). Counsel's written assessment was that the sold product meets 1630 and isn't a reportable matter under 15(b), but a certificate and records defect, and a GCC was issued. Downgraded goods were released only after the retest passed."

### Result
"On the first 3 production lots with the new process, 5 rugs per lot and 10 tufts per rug, mean tuft bind was 4.1 lbf (18.2 N), with a minimum single rug of 3.6 lbf. Dark blue and forest green reached grade 3–3.5 wet crocking and 4–4.5 dry, meeting the customer requirement of grade 3 or better, and after the specified cycles of the customer's vacuuming durability method there was no abnormal tuft loss or backing powdering. One season after relaunch, the quality return rate fell from 4.1% to 0.8%. The cost: 6,500 rugs in stock downgraded, a net loss of about $190,000; about 720 of the roughly 17,500 sold came back, $36,000 at FOB; and return logistics and handling were an actual spend of about $8,640. The total was about $234,640 (actual cost basis, with sold-goods returns at FOB), borne by the rug mill. It took until week 9 after the quarantine to resume shipments."

## 4. Follow-up questions and answer points

### 1. "How did you know the adhesive was the primary cause and not the tufting machine?"
- Look at the stratification: changing the adhesive formula on the same machine made a much bigger difference than changing machines with the same formula. Worked out, the adhesive formula accounted for about 1.35 lbf and yarn feed tension for about 0.65 lbf.
- There's direct evidence too: dry adhesive weight with the cost-reduced formula was 590–640 g/m², only about 80% of the 750 design value.

### 2. "If the oven was also too cool, why not re-bake and release?"
- In the separation test the cost-reduced formula reached only 2.7 lbf even fully cured, still below 3.0. Re-baking only improves cure and can't add back the missing adhesive.
- Finished rugs are already edged and bound and can't go back through the coating and oven line, and hand-coating would be uneven and would change the construction the 16 CFR 1630 test covers.

### 3. "Which measure gets the credit for 4.1 lbf?"
- 4.1 lbf is the result of the three measures together, adhesive, oven and feed tension, and you can't assign it to one.
- Talk about each factor's contribution only from the stratification and the separation test: the adhesive is the primary cause, feed tension the secondary, and add-on matters more than cure.

### 4. "Why redo 16 CFR 1630? You only changed the adhesive."
- This rug has one side over 6 ft and an area of 40 sq ft, which puts it in 1630's carpet scope. That's a legal requirement, and it has to be backed by a GCC.
- Both the adhesive formula and the cure process changed, and flammability could change with them, so a third party redid the pill-test prototype and the GCC was updated.

### 5. "Is the wet-crocking color transfer the same cause as the pile loss?"
- No. The color transfer comes from insufficient washing after dark-shade dyeing, with loose dye migrating under wet rubbing. It's an independent failure source.
- So the measures are separate too: added reduction clearing and soaping end-point control, with AATCC 165 judged by dry and wet and by color.

### 6. "Did the oven display a normal temperature? How did you find it?"
- In this case it was measured on the fabric in the last oven zone: 112–118 °C, below the adhesive supplier's requirement of 130 °C or more. Stratified by shift, the night shift had the lowest last-zone temperature, and tuft bind about 0.2 lbf lower than the day shift.
- So the prevention measures say the oven temperature is judged by the measured profile, not the machine setpoint.

### 7. "Who bore the loss of about $235,000?"
- About $234,640 on an actual cost basis, with sold-goods returns at FOB: a net downgrade loss on stock of about $190,000, $36,000 for sold-goods returns at FOB, and about $8,640 for return logistics and handling, borne by the rug mill.
- Return handling per unit was high because rugs are bulky.

### 8. "The roughly 17,500 sold rugs also used the cost-reduced formula. Why not recall?"
- Tracing by adhesive lot showed that sold and stock rugs, except 2 lots from early production, all used the cost-reduced formula and shipped under the original GCC, and the 1630 prototype test wasn't redone after the formula change.
- A third party took retained samples from 2 cost-reduced lots and redid the 1630 pill test on the cost-reduced construction, and all 8 specimens in each set passed (1630.3 requires at least 7 of 8 to pass).
- Compliance counsel's written assessment: after the retest, the sold product meets the flammability requirements of 1630, so it isn't a reportable matter under CPSA 15(b). What was missing was the prototype confirmation record and the basis for the GCC, a certificate and records defect, so a GCC was issued based on the retest report and filed.

## 5. Common mistakes

- **Calling 3.0 lbf a regulatory limit**: 3.0 lbf is a customer requirement that matches the common floor for residential cut-pile carpet, an industry practice. The legal requirement is the flammability performance in 16 CFR 1630. Wet crocking of grade 3 or better is a customer requirement too.
- **Getting primary and secondary causes backwards**: the adhesive (too little add-on plus too little cure) is the primary cause, and yarn feed tension on machine No. 1 the secondary. Between add-on and cure, add-on matters more.
- **Treating "shedding" as one problem**: pile loss, backing powdering and wet-crocking color transfer are three failure sources, and the color transfer's root cause is in dyeing after-treatment, with nothing to do with the adhesive.
- **Crediting 4.1 lbf to a single measure**: it's the result of all three measures together.
- **Leaving out the compliance review**: once the adhesive and cure change, 16 CFR 1630 has to be assessed, the test redone and the GCC updated. That's a key action in this case.
- **Talking only about results and skipping the cost**: 6,500 rugs downgraded, about $234,640 in actual cost, and shipments only resuming in week 9. Bring all of these up yourself.

## 6. Debrief: if I did it again

- When the adhesive formula was changed to cut cost, the cross-section and durability should have been reconfirmed, along with whether 16 CFR 1630 testing had to be redone. This case's prevention measures wrote that into every change of pile height, primary backing or adhesive supplier.
- Release only checked appearance and dry color and didn't cover vacuuming or wet mopping, which is why the problem dragged on until after launch. The release set of "tuft bind + wet crocking + vacuuming durability" should have existed from the start.
- Watching only the oven setpoint and not the measured profile is one reason under-curing went unnoticed for so long.
