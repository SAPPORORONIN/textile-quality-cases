---
case: "HT-005"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-005 Mattress protector: TPU membrane leaking after laundering

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-005).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "A supplier switched a raw material without telling you. How did you find out and handle it?" | Supplier change management, material identification | FTIR confirmed polyether TPU had been replaced with polyester TPU; the contract locks the membrane type, with incoming spot checks |
| "Tell me how you handled an abnormal return rate after launch." | 8D closure, disposition and cost | Freeze, stratify and dismantle, trace by membrane roll; state clearly the 30,000 pieces downgraded and the $406,600 loss |
| "After a change, you found sold product had no compliance test record. How do you decide whether to report or recall?" | Compliance judgment, certificate and records management | Retested 16 CFR 1632 on retained samples with a written assessment from counsel; a failed retest would mean assessing a 15(b) report and recall |

## 2. 30-second version

"After a lot of 130,000 mattress protectors launched, the quality return rate reached 4.2%, against about 1.2% for similar styles, with leakage at 3.6%. After 10 washes under the customer's laundering conditions, plain-area hydrostatic pressure was only 620 mm against a customer post-laundering requirement of 3,000 mm. I stratified and dismantled samples and ran FTIR, and confirmed the membrane supplier had switched from polyether TPU to polyester TPU without approval. The polyester type hydrolyzed and turned brittle after hot washing and drying, and that was the main cause, with needle-hole chains and low heat-seal pressure at the binding as contributing factors. After switching back to polyether membrane and changing the needle size and heat-seal window, plain-area hydrostatic pressure after washing was 8,500 mm or more, and leakage returns fell to 0.5%. The cost was 30,000 pieces in stock and in production downgraded and a loss of about $406,600 (actual cost basis, with sold-goods returns at FOB), borne by the membrane supplier, and shipments only resumed in week 8."

## 3. 2-minute version

### Situation
"The product was a mattress protector with a knit face and a TPU waterproof membrane, an order of 130,000 pieces, $1.95M in goods value. After launch, the verified return rate for all quality reasons reached 4.2%, against about 1.2% for similar styles, and leakage was 3.6%, against about 0.6% for similar styles. Under the customer's laundering conditions, a hot wash plus medium tumble dry, plain-area hydrostatic pressure after 10 washes was only 620 mm against a customer post-laundering requirement of 3,000 mm, with seams and corners lower still. Failures concentrated in thin areas of the membrane, the four bound corners and label seams. At that point about 100,000 pieces had shipped and sold, with another 21,000 in stock and 9,000 in production."

### Task
"I had three things to do: find the root cause of the leakage and restore long-term waterproofing of the membrane and seams while keeping a soft hand; decide what to do with stock, work in progress and sold product; and fill in the 16 CFR 1632 prototype confirmation that was missing after the material switch, and judge whether the sold product had a compliance problem."

### Action
1. **Containment and stratification**: in week 1 after returns rose, finished and semi-finished goods with the same membrane lot were frozen and stratified by membrane roll, coating shift and sewing line. AATCC 127 was used to measure hydrostatic pressure on plain areas and near seams, with dyed-water pressure testing to locate pinholes, recording before laundering, after laundering and in the dry state.
2. **Dismantle to separate failure types**: failed samples were taken apart to distinguish pinholes in the membrane itself, needle penetration, insufficient heat-sealing and shear damage at the binding, so we didn't put all the leakage down to one cause.
3. **Confirm the membrane type**: in week 3, FTIR of the failed membrane showed a strong ester carbonyl peak (about 1730 cm⁻¹), matching the polyester reference spectrum, while the originally approved polyether membrane is dominated by ether absorption (about 1100 cm⁻¹). After 10 washes the failed membrane kept only about 35% of its tensile strength, against about 92% for the polyether control, and polyether membrane of the same thickness still held over 8,000 mm after 10 washes. The membrane supplier then confirmed the switch in writing. This was the main cause.
4. **Find the contributing factors**: TPU membrane thickness varied across the roll width, and thin areas cracked first after washing and flexing. At the binding, needles were too large and stitches too dense, forming continuous chains of needle holes. The binding heat-seal reached its set temperature, but effective contact pressure was too low, so the edges delaminated after washing. Shipment inspection only checked new product for plain-area leaks, didn't cover post-laundering, seams or corners, and didn't check the membrane type.
5. **Correct and verify**: the contract locks in polyether TPU, every lot comes with a material certificate, incoming lots get FTIR spot checks, and membrane thickness, pinholes and head/tail-of-roll performance were added to incoming sampling. Finer needles, with optimized stitch length, presser-foot pressure and binding width, and the heat-seal now records measured temperature, pressure and dwell time. A post-laundering waterproof verification matrix covers four location types, plain area, corners, zipper/label and binding, with moisture vapor transmission verified at the same time so the fix didn't rely on simply thickening the membrane.
6. **Compliance retest and disposition**: tracing by membrane roll showed all 130,000 bulk pieces used polyester membrane, while the pre-production samples and prototype test used polyether sample membrane. Retained samples with the bulk construction were given a 16 CFR 1632 prototype test, and the third-party report showed char length of 0.8 in or less from the nearest point of the cigarette, a pass. Compliance counsel's written assessment was that this was a certificate and records defect, not a reportable matter under CPSA 15(b), and a GCC was issued based on the retest report. The 21,000 pieces in stock and 9,000 in production had labels removed with the customer's agreement and were downgraded to a liquidation channel, with packaging no longer saying 'waterproof', and released only after the retest passed."

### Result
"On the first 3 production lots with the new membrane and construction, 5 pieces per lot, plain-area hydrostatic pressure after 10 washes was 8,500 mm or more, seams and corners 3,500 mm or more, and the customer's leak criterion passed. The 16 CFR 1632 prototype test was completed for the new membrane and construction and the GCC updated. One season after launch, the return rate for all quality reasons fell to 1.1%, and leakage-related returns to 0.5%. The cost needs stating clearly too: 30,000 pieces downgraded, a net loss of about $310,000; about 4,200 sold pieces returned, $63,000 at FOB; and about $33,600 in return logistics and handling, about $406,600 in total (actual cost basis, with sold-goods returns at FOB), borne by the membrane supplier that switched material without approval. It took until week 8 after the freeze to resume shipments. And polyester TPU keeps hydrolyzing, so sold product will keep coming back after the observation period. Those returns are added quarterly, so the account isn't closed yet."

## 4. Follow-up questions and answer points

### 1. "How did you know the membrane type had changed, and it wasn't just too thin?"
- The FTIR spectra separated the two directly: the failed membrane had a strong ester carbonyl peak (about 1730 cm⁻¹), while the originally approved polyether membrane is dominated by ether absorption (about 1100 cm⁻¹).
- The performance comparison pointed to membrane type too: polyether membrane of the same thickness still held over 8,000 mm after 10 washes, and tensile strength retention after washing was about 35% for the failed membrane against about 92% for the polyether control.
- Thickness variation was real, but it was a contributing factor that decided where thin areas cracked first. The main cause of the large drop in plain-area hydrostatic pressure was hydrolysis of polyester TPU.

### 2. "New product passed shipment inspection. Why did it only show up after launch?"
- Shipment inspection only checked new product for plain-area leaks, and the problem with polyester TPU only shows after hot washing and drying.
- The inspection also didn't cover high-stress areas like seams and corners, or check the membrane type. The rule now is that waterproof release must include post-laundering seam and corner samples, and plain-area samples alone aren't accepted.

### 3. "About 100,000 pieces sold with no matching prototype record. Why not recall?"
- First, retained samples with the bulk construction (polyester TPU) were given a 16 CFR 1632 prototype test, and the third-party report showed every specimen's char length at 0.8 in or less from the nearest point of the cigarette, against a requirement of 2 in or less, a pass.
- Compliance counsel's written assessment: after the retest, the sold product meets the performance requirements of 1632, so it isn't a reportable matter under CPSA 15(b). What was missing was the post-switch prototype confirmation record and the basis for the GCC, a certificate and records defect, so a GCC was issued based on the retest report and filed.
- The contingency was set in advance too: had the retest failed, the sold product wouldn't have met a mandatory standard, requiring an immediate 15(b) reporting and recall assessment.

### 4. "This style has no fill layer. Does 16 CFR 1632 definitely apply?"
- 16 CFR 1632.1 defines a mattress pad to include absorbent pads, but this style has no fill layer, and I didn't find a specific CPSC interpretation on whether it necessarily falls under that definition.
- Industry usually treats such products as covered, and this case does too: a prototype test, records kept and a GCC issued. Don't say "the regulation clearly requires this style to be tested".

### 5. "Why did the 30,000 downgraded pieces need a 1632 retest first too?"
- Downgrading only changes the 'waterproof' performance claim. This case treats 1632 as applicable, so downgraded product needs prototype confirmation too.
- These pieces used polyester membrane with no prototype confirmation, so the prototype test was done before the downgraded sale, with release only after a pass. Otherwise they couldn't be sold.

### 6. "Why not just make the membrane thicker?"
- Thickening doesn't solve hydrolysis of polyester TPU, and it would hurt the soft hand and moisture vapor transmission.
- So the corrective action was switching back to polyether membrane and controlling thickness and pinholes, with moisture vapor transmission tested during verification so the fix didn't rely on simply thickening the membrane.

### 7. "How was the $406,600 loss calculated, and why should the supplier bear it?"
- The total is on an actual cost basis, but the three items are calculated differently: the net downgrade loss on 30,000 pieces in stock and in production was about $310,000; about 4,200 quality returns of sold goods at FOB were $63,000; and return logistics and handling were an actual spend of about $33,600.
- The membrane supplier switched material without notice and confirmed the switch in writing afterward, so it bears the loss.
- And add one more line: later returns of sold product are added quarterly, so this isn't the final figure.

## 5. Common mistakes

- **Calling 3,000 mm a regulatory requirement**: it's the customer's post-laundering hydrostatic requirement. 16 CFR 1632 is a mandatory flammability (cigarette ignition) standard, and it doesn't cover waterproofing.
- **Saying the regulation clearly settles whether 1632 applies**: this style has no fill layer, no specific CPSC interpretation was found, and it's treated as covered by industry practice.
- **Getting the primary and contributing causes backwards**: the main cause was hydrolysis after the membrane switched from polyether to polyester TPU. Thickness variation, needle-hole chains and low heat-seal pressure at the binding are contributing factors, and the narrow scope of shipment inspection is the system cause.
- **Calling the sold product "noncompliant product"**: the retest passed, and counsel assessed it as a certificate and records defect, not product that fails the standard. But you can't say "there was no problem at all" either.
- **Talking only about results and skipping the cost**: 30,000 pieces downgraded, about $406,600 in actual cost, shipments resuming in week 8, and later returns still being added quarterly. Bring all of these up yourself.
- **Calling the downgrade "problem solved"**: downgraded product had labels removed, no longer said "waterproof", and was released only after a 1632 retest. State all those conditions.

## 6. Debrief: if I did it again

- The membrane type was never written into the contract, and incoming material wasn't checked for type, which is why the supplier's switch went unnoticed. That's a system gap, not just the supplier's problem, and you should admit it yourself in the debrief.
- The switch happened before bulk production: the pre-production samples and prototype test used polyether sample membrane, and bulk was all polyester. With traceability from membrane roll to finished lot and incoming FTIR spot checks in place, it would have been stopped before production.
- Testing waterproof release only on new plain areas left post-laundering durability and seam risk to consumers. Post-laundering seam and corner samples should have been release conditions long ago.
- After an equipment change, a membrane change or heat-seal head maintenance, first-article seam verification should be done. Watching only the set temperature and not the actual contact pressure is how the binding delamination slipped through.
