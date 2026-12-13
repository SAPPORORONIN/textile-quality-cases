---
case: "RM-003"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: RM-003 Water-based plastisol-alternative print: wet crocking, cracking and loss after laundering

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-003).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a multi-factor quality problem. How did you tell what could be saved from what couldn't?" | Root cause analysis, control tests | A control test separated "under-curing" from "the ink itself failing", and disposition went by ink lot |
| "The equipment shows normal parameters, but the product fails. How do you investigate?" | Process verification, measurement awareness | The equipment showed 150 °C, but the measured print surface was only 128–135 °C |
| "How did you disposition nonconforming goods already produced? Who bore the loss?" | Disposition decisions, compliance, cost | 5,600 pcs post-cured and released, 3,400 downgraded, labels and channel for downgraded goods, recovery under the subcontract |

## 2. 30-second version

"On a batch of 49,000 black sweatshirts, pre-shipment testing found the water-based print's wet crocking was only grade 1.5 against a customer requirement of ≥ 3.0, and about 18% of the print area was lost after 5 washes. I measured the print surface temperature and found the equipment showed 150 °C but the actual was only 128–135 °C, so every lot was under-cured; ink lot C also had low solids and excess softening additive. A control test showed lot A reached grade 3.5 once fully cured, while lot C was still only 2.0 after curing. In the end 5,600 pcs were post-cured and released, 3,400 were downgraded, and representative samples from the new process reached wet crocking grade 4.0. The cost was a loss of about $52,300, borne by the print shop, and the last lot shipped about 3 weeks late."

## 3. 2-minute version

### Situation
"This was a printed sweatshirt, an order of 49,000 pcs worth $980K, and the first lot of black sweatshirts used an eco water-based print. Pre-shipment testing found three problems: color loss in wet crocking, cracking at the edges of the design, and patchy loss after washing. AATCC 8 wet crocking was only grade 1.5, while the customer requires ≥ 3.0 for prints (a customer requirement); after 5 washes with the customer's garment home-laundering program (AATCC 150 conditions), about 18% of the print area was lost. Some samples also had a residual odor. By then 9,000 pcs had been printed, and about 40,000 remained unprinted."

### Task
"I had to find why the print wasn't durable, decide how to disposition the 9,000 printed pcs, and set up a process window that balanced eco ink, soft hand and print durability so the rest could go back into production. The odor also meant confirming chemical compliance."

### Action
1. **Freeze and stratify**: froze semi-finished goods from the same ink lot and the print workshop, stratified by color, screen mesh and curing equipment, and tested the center, edges and overprinted areas of the design separately to tell insufficient adhesion from insufficient flexibility.
2. **Measure actual values, not setpoints**: the 9,000 printed pcs used 3 ink lots, mapped one to one by the ink mixing records. Measurement showed the dryer displayed 150 °C but the print surface was only 128–135 °C with 60–70 s dwell, below the ink supplier's requirement of ≥ 150 °C and ≥ 2 min; residual water in overprinted areas after flash drying was 6–8% against ≤ 2%. Ink lot C also had only 32% solids (spec 40 ± 2%) and 9% softening/plasticizing additive (recommended ≤ 5%), which the print shop had added on its own to improve hand.
3. **Use a control test to tell what could be saved**: on the same sweatshirt fabric, 5 pcs per group. Ink lot A cured as in bulk gave grade 1.5 / 17% loss after washing, and fully cured at a print-surface temperature of 150 °C for 2.5 min gave grade 3.5 with no loss; ink lot C cured as in bulk gave 1.5 / 19%, and fully cured still only 2.0 / 12%. Conclusion: lots A and B were under-cured and could be saved by post-curing; lot C's problem was the ink itself.
4. **Chemical screening**: because of the residual odor and the excess additive in lot C, samples went to a third-party lab by ink lot. The plasticizer was a non-phthalate type, and phthalates on the customer RSL list were all below the 50 ppm reporting limit; formaldehyde was 35–48 ppm before post-curing and ≤ 20 ppm after; the odor came from residual ammonia and water in the under-cured ink, and passed reassessment after post-curing. This style sells in California, and Compliance assessed under the customer's Prop 65 program that no warning was needed, with the conclusion and records filed.
5. **Disposition by ink lot**: the 5,600 pcs from lots A and B were post-cured in a tunnel dryer at a measured print-surface temperature of 150 °C with 2.5 min dwell; 5 pcs per print lot reached wet crocking grade 3.5 with no loss after washing, and formaldehyde and odor retests passed, so they were released. The 3,400 pcs from lot C couldn't be saved and were downgraded: the design carries the brand, so they went only to the brand's own outlet stores; all statutory labels were kept; the original care label no longer had a reasonable basis (16 CFR 423), so retained samples were washed 5 times hand wash cold, inside out, line dry, losing about 2%, and a new permanent care label was sewn on on that basis.
6. **Rebuild the process window**: redefined ink solids, viscosity, squeegee pressure and screen mesh; used a data logger to confirm actual print-surface temperature and dwell, and set up first-article cure confirmation after each color change; staged drying and moderate post-curing; and softening additive used within the ink supplier's recommended limit. The remaining roughly 40,000 pcs only resumed printing after QA released the first article on the new process."

### Result
"Representative samples from the new process went from wet crocking grade 1.5 to 4.0, with no visible loss after 5 washes and design cracking within the customer's appearance grade. Of the 9,000 printed pcs, 5,600 were released after post-curing. The cost: 3,400 pcs downgraded, with the garment factory cutting and printing replacements and the fabric mill supplying fabric in about 2 weeks; the last lot shipping about 3 weeks later than planned; and a loss of about $52,300 (actual cost), made up of net downgrade loss $40,800, post-curing $7,000, and chemical screening and retesting $4,500. The print shop is the garment factory's subcontractor and bore this loss under the subcontract's quality clause. On the system side, print release now checks dry crocking, wet crocking, appearance after washing and cracking after stretching together, and cure profiles are judged by the actual print temperature."

## 4. Follow-up questions and answer points

### 1. "If every lot was under-cured, why not post-cure them all and release them?"
- The control test answered that: lot C fully cured was still only grade 2.0 with 12% loss after washing, short of ≥ 3.0.
- Lot C had 32% solids and 9% plasticizing additive, and post-curing can neither add back film former nor remove plasticizer. So disposition went by ink lot, not one rule for all.

### 2. "How did you know which ink lot each sweatshirt used?"
- Print lots map one to one to ink lots through the ink mixing records, and that mapping is the basis for disposition.
- Release was also sampled by print lot: 5 pcs per print lot from lots A and B were retested, not tested once and released as a whole.

### 3. "The equipment showed 150 °C. Why measure it yourself?"
- In the investigation, solids, viscosity, additive ratio, print thickness, measured cure temperature and moisture were all measured together.
- Temperature paper and a surface thermocouple showed the print surface was only 128–135 °C with 60–70 s dwell. So prevention states that cure profiles are judged by the actual print temperature, and equipment setpoints are no substitute for verification.

### 4. "There was a residual odor. How did you judge the compliance risk? How was Prop 65 handled?"
- With the odor plus excess additive in lot C, samples went to a third-party lab by ink lot: the plasticizer was non-phthalate, phthalates were below the 50 ppm reporting limit, formaldehyde was ≤ 20 ppm after post-curing, and APEO wasn't detected.
- Prop 65 is a California regulation, not a customer requirement. Compliance assessed it under the customer's Prop 65 program: no listed phthalates were detected and estimated exposure was below the safe harbor level, so no warning was needed. If a retest exceeded the safe harbor, a warning in the prescribed format would be required, or the product couldn't be sold in California.

### 5. "Why not just remove the labels and sell the downgraded goods to a liquidator?"
- The printed design itself carries the brand, which can't be removed with the label, so they were sold only in the brand's own outlet stores.
- Statutory labels for fiber content, country of origin and company identification (RN) must be kept (16 CFR 303.16(a)).
- Washing per the original care label loses about 18% of the print area, so it had no reasonable basis (16 CFR 423). A new care method was verified on retained samples, a new permanent care label was sewn onto each piece, and the hangtag states that print wash durability is lower than full-price goods.

### 6. "How was the $52,300 loss calculated? Who bore it?"
- 3,400 pcs at FOB $20 is $68,000, with about 40% recovered through outlet stores, a net loss of $40,800; post-curing 5,600 pcs actually cost $7,000 (about $1.25 each); chemical screening and retesting $4,500.
- The print shop is the garment factory's subcontractor, and under the subcontract's quality clause it pays the garment FOB loss less salvage and bears rework and testing costs.

### 7. "The print shop added softening additive for hand. How do you balance hand and durability?"
- Hand can't be bought with excess additive: softening additive is used within the ink supplier's recommended limit, unnecessary heavy deposits are reduced, and it's controlled through a process window of solids, viscosity, squeegee pressure and screen mesh.
- Prevention requires RSL and durability verification to be repeated whenever the ink supplier, formula or environmental claim changes.

## 5. Common mistakes

- **Calling grade 3.0 a regulatory requirement**: ≥ 3.0 is the customer's requirement for prints, and the RSL is a customer list; Prop 65, 16 CFR 423 (care labels) and 16 CFR 303 (statutory labels for fiber content, country of origin, RN and so on) are the regulations.
- **Presenting grade 4.0 as the result for goods already printed**: 4.0 is representative samples from the new process; the 5,600 printed pcs were grade 3.5 after post-curing.
- **Describing a single cause**: under-curing is the common cause across all lots, residual water in overprints is another factor, and lot C also had low solids and excess additive, which is exactly why it couldn't be saved.
- **Blaming "water-based ink just isn't durable"**: lot A reached grade 3.5 once fully cured, so the problem is the process window and formula control, not eco ink itself.
- **Talking only about results, not the cost**: 3,400 pcs downgraded, a loss of about $52,300, and the last lot about 3 weeks late. Bring all of these up yourself, and make clear the print shop bore the loss under the subcontract.

## 6. Debrief: if I did it again

- If first-article release had included wet crocking, appearance after washing and cracking after stretching from the start, and measured the print surface temperature, the problem could have been found before 9,000 pcs were printed.
- The print shop adding additive on its own wasn't stopped, which shows ink formula changes lacked confirmation; formula changes should pass durability and RSL verification before going into bulk.
- Looking only at the dryer's displayed value was a gap in process verification, and first-article cure confirmation after each color change should have been routine long before.
