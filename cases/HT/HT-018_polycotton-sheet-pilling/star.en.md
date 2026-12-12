---
case: "HT-018"
version: "1.1.2"
updatedAt: "2026-12-12"
---
# STAR Script: HT-018 Poly-cotton sheet set: pilling after laundering

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-018).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "An upstream supplier quietly changed raw material. How did you find out and handle it?" | Supply chain change management, accountability | Neither the fiber nor the twist change was notified; the loss was assigned to the responsible party under the contract |
| "Two factors changed at once. How did you separate the main cause from the contributing one?" | Root cause analysis, verification design | The retained-sample trace only narrowed it to the yarn; a single-factor spinning trial separated main and contributing causes |
| "How did you disposition nonconforming goods that were already packed?" | Disposition decisions and their cost | Finished goods couldn't be fixed, so they were downgraded; unprinted fabric was redeployed as pocketing; the rest was remade |

## 2. 30-second version

"On an order of 60,000 poly-cotton sheet sets, the first 18,000 sets tested at only pilling grade 2.0 after 5 washes before shipment, against a customer requirement of 3.5. I found the spinning mill had switched low-pill polyester to regular polyester without notice and also lowered the twist factor from 3.6 to 3.3. A retained-sample trace plus a single-factor spinning trial confirmed the fiber substitution as the main cause and the lower twist factor as a contributing factor. The 18,000 packed sets were de-labeled and downgraded, the 162,500 m of unprinted fabric was redeployed as pocketing, and the remaining 42,000 sets were re-spun and rewoven, with the new-yarn fabric pilling at 3.5–4.0. The cost was a loss of about $269,169, a delay of about 11 weeks, and the customer cancelled 18,000 sets."

## 3. 2-minute version

### Situation
"The product was a 50/50 poly-cotton 200-thread-count percale sheet set with a pigment print, an order of 60,000 sets at FOB $14, value $840,000. The customer's fabric specification required ASTM D3512 random tumble pilling at 30 min ≥ 3.5 after 5 home launderings per AATCC 135. That's a customer requirement, not a legal one. The first 18,000 sets were packed and awaiting shipment when the third-party lab's pre-shipment test came back at pilling 2.0, with all three components, flat sheet, fitted sheet and pillowcase, failing; the fabric mill's retained fabric lots retested at 2.0–2.5. The same style and specification last season had been 3.5–4.0."

### Task
"I had to find why pilling got worse, decide what to do with the packed goods and the fabric in process, get the rest of the order back to normal delivery, and assign the loss to the responsible party under the contract."

### Action
1. **Containment**: the bedding factory stopped cutting, the fabric mill stopped printing, and all fabric in process was frozen.
2. **Look for changes**: I pulled the spinning mill's raw material receiving records, fiber certificates and process sheets, and found this season's yarn lots used regular polyester, with the twist factor down from last season's spinning process value of 3.6 to 3.3 (that value wasn't in the fabric spec). The reason was that low-pill polyester was in short supply with lead time extended about 4 weeks, so the spinning mill substituted the fiber to meet delivery and lowered twist to raise output, and neither change was notified in writing to the fabric mill or the brand. The fabric mill's yarn receiving check only tested count and strength, and regular polyester actually has higher strength, so the yarn 'passed'.
3. **Separate main from contributing cause**: first, a retained-sample trace: last season's 9 fabric lots pilled at 3.5–4.0 and this season's 7 lots at 2.0–2.5, but both factors changed between the two groups, so that only showed the problem was in the yarn. Then, using the spinning mill's remaining roughly 2 t of low-pill polyester, a small lot was spun at this season's twist factor of 3.3, woven and finished with the bulk process, and 3 specimens pilled at 3.0. Switching back only the fiber gained about 1 grade, and the lower twist factor cost about 0.5 grade, so the fiber substitution is the main cause and the twist factor a contributing factor.
4. **Disposition**: for the 18,000 packed sets, the pilling came from the fiber and yarn structure, finished goods can't be singed or sheared, and an anti-pilling finish trialed on retained samples only reached 2.5–3.0, so the customer rejected them. With the customer's written consent they were de-labeled and sold as unbranded product to an off-price channel at a residual value of about 35% of FOB, relabeled for fiber content, country of origin and dealer identity under the FTC textile fiber labeling rules (16 CFR 303). The 162,500 m of bleached fabric awaiting printing didn't have the customer's print yet, so it was redeployed as pocketing fabric, which has no pilling requirement, sold under its actual content and specification. The remaining 42,000 sets went back to low-pill polyester and the original twist factor, and were re-spun, rewoven, bleached, printed and sewn.
5. **Correction and standardization**: the fabric spec now lists 'low-pill polyester (with fiber supplier and grade)' and twist factor as locked parameters, and a change needs a written request and a pilling retest. The fabric mill checks fiber certificates at yarn receipt and weaves a small sample from each yarn lot for a pilling test. The bedding factory tests pilling on each fabric lot and only cuts once it passes. The supplier manual and fabric supply contract gained a raw material substitution notification clause, and the PFMEA added 'raw material substitution' as a failure cause."

### Result
"The first 6 fabric lots from the new yarn pilled at 3.5–4.0, minimum 3.5, and finished-goods samples from the first 3 production lots were all 3.5 or better. The cost needs to be clear too: a loss of about $269,169 (actual cost, goods at FOB), made up of the de-labeled downgrade at about $163,800, the price difference on fabric redeployed as pocketing at about $69,469, the late-delivery discount of $29,400, and testing, the spinning trial and re-inspection at about $6,500. The remaining 42,000 sets were delivered about 13 weeks later, about 11 weeks past the original date, and the customer cancelled the 18,000 downgraded sets without replacement. Under the contract, the downgrade loss and fabric price difference were borne by the fabric mill (including spinning), on the basis of the development approval record that the fabric mill signed and that is a technical annex to the contract. The late-delivery discount and testing costs were split equally between the fabric mill and the bedding factory, because the bedding factory's incoming inspection didn't test pilling either. In total, the fabric mill bore about $251,219 and the bedding factory about $17,950."

## 4. Follow-up questions and answer points

### 1. "The retained-sample trace already showed a difference. Why do a spinning trial too?"
- Between last season and this season, two factors changed at once, fiber and twist factor, so the comparison only showed the problem came from the yarn, not which was the main cause.
- Spinning the remaining low-pill polyester at this season's twist factor of 3.3 changed only the fiber, and the result was 3.0: about 1 grade better than this season's bulk and about 0.5 grade below last season. That's what separated the fiber as the main cause and the twist factor as a contributing factor.

### 2. "Is the spinning trial conclusion reliable?"
- Say the limitation up front: only one trial lot and 3 specimens, so the magnitudes are estimates, not precise effect sizes.
- That's why the corrective action didn't only change the fiber: the fiber went back to the low-pill polyester confirmed at development, the twist factor back to last season's process value of 3.6, and both were made locked parameters together.

### 3. "Why not fix the finished goods with an anti-pilling finish?"
- The pilling comes from the fiber and yarn structure, and finished goods can't be singed or sheared again.
- An anti-pilling finish trialed on retained samples only got to 2.5–3.0, still short of 3.5, and the customer rejected the goods, so downgrading was the only option.

### 4. "Why didn't yarn receiving inspection catch it?"
- The fabric mill's yarn receiving only tested count and strength, and regular polyester actually has higher strength, so the result was 'pass'.
- The bedding factory's incoming inspection only tested strength, shrinkage and colorfastness, not pilling either. Low-pill polyester was written only in the development approval record, a technical annex to the contract, and wasn't a locked parameter in the fabric spec or purchase contract, so nobody checked it at inspection. None of the three gates had a check aimed at this risk.

### 5. "Why could the unprinted fabric be redeployed, while the finished goods could only be downgraded?"
- The 162,500 m was bleached but didn't have the customer's print yet, so it could be redeployed as pocketing fabric with no pilling requirement, sold under its actual content and specification, at a price difference of about 45% of the original $0.95/m.
- The finished goods already carried the customer's brand and print, so after the customer rejected them, they could only be de-labeled and sold to an off-price channel at a residual value of about 35% of FOB, and relabeled under 16 CFR 303.

### 6. "How was the loss split? Why did the bedding factory share it?"
- The fabric mill's technical department signed the development approval record confirming low-pill polyester. That record is a technical annex to the fabric supply contract, and the contract prohibits changing the fiber spec confirmed in the annex without written consent. The spinning mill is the fabric mill's own chosen partner, and the fabric mill answers for its raw material changes, so the downgrade loss and fabric price difference were borne by the fabric mill (including spinning).
- In total, the fabric mill bore about $251,219 and the bedding factory about $17,950.
- The late-delivery discount and testing costs were split equally between the fabric mill and the bedding factory, because the bedding factory's incoming inspection didn't test pilling.
- What I report is the loss at actual cost. The case doesn't record whether the recovery was actually received, so don't call it a net loss.

### 7. "What's the Cpk after the improvement?"
- I don't report Cpk. Pilling is graded data, so only the pass rate and grade distribution are reported.
- What I can report: the first 6 fabric lots from the new yarn pilled at 3.5–4.0, minimum 3.5, and finished-goods samples from the first 3 production lots were all 3.5 or better.

## 5. Common mistakes

- **Calling grade 3.5 a regulatory requirement**: pilling ≥ 3.5 is a requirement of the customer's fabric spec, not a legal one; what the relabeling after de-labeling relies on is the FTC's 16 CFR 303.
- **Reversing main and contributing causes, or describing a single cause**: the fiber substitution is the main cause and the lower twist factor a contributing factor; saying only "the spinning mill changed the fiber" leaves out twist.
- **Giving the trial results as precise numbers**: about 1 grade and about 0.5 grade are estimates from one trial lot and 3 specimens, so make the magnitude clear.
- **Talking only about recovery, not the cost**: a loss of about $269,169, a delay of about 11 weeks, and the customer cancelling 18,000 sets. Bring all of these up yourself.
- **Getting the split wrong**: the spinning mill is the fabric mill's own chosen partner, so the downgrade loss and fabric price difference are borne by the fabric mill (including spinning), on the basis of the development approval record it signed, which is a contract annex; the late-delivery discount and testing costs are split equally, because the bedding factory didn't test pilling on incoming fabric. The fabric spec not locking the fiber is a system gap to admit in the debrief, not a reason for the split.

## 6. Debrief: if I did it again

- Low-pill polyester was confirmed at development, and the development approval record was a contract annex, but it wasn't a locked parameter in the fabric spec or purchase contract, and neither yarn receiving nor incoming inspection checked it. That's a system gap, and a debrief should admit it up front.
- Yarn receiving and incoming inspection only tested strength-type indicators, and regular polyester has higher strength, so inspection actually 'passed' it. Pilling is a key performance property of this product, and it should have been tested by fabric lot before cutting was released.
- The raw material substitution triggered nobody's retest. Substitution notification clauses in the supplier manual and contract should exist when the supply relationship is set up, not be added after something goes wrong.
