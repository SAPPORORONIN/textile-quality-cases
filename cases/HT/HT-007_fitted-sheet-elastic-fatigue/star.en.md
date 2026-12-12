---
case: "HT-007"
version: "1.0.1"
updatedAt: "2026-12-12"
---
# STAR Script: HT-007 Fitted sheets: elastic fatigue and corners slipping off

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-007).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a quality problem that only showed up after launch. How did you handle it?" | 8D closure on a post-sale problem | Went from returns back to lab reproduction, and investigated four failure modes separately |
| "Shipment testing all passed. Why were consumers still returning it?" | Verification design, use scenarios | Only static pull on new pieces was tested, not cyclic recovery after washing or repeated fitting at the corners |
| "The care label was wrong and the goods were already sold. What did you do?" | Compliance judgment, handling in parts | New production, stock and sold goods handled separately, assessed under the FTC Care Labeling Rule |

## 2. 30-second version

"A fully elasticated fitted sheet, an order of 60,000 pieces, had corners slipping off after users washed it 8–10 times, with a verified quality return rate of 3.9%. After 10 wash-and-dry cycles by the customer method, elastic recovery was only 58% (customer requirement 80% or more), and corner pull-off force was 72 N (customer requirement 110 N). There were several root causes: the pre-stretch ratio in sewing was too high and the encasement too narrow, and the care label said low tumble dry while pre-production verification only covered line drying, with the natural-rubber elastic showing clear heat aging. After switching to a heat-aging-resistant elastic, rebuilding the process windows for pre-stretch ratio, encasement width and stitch length, and changing the corners to continuous encasement with backtacking, mean recovery was 86% and mean corner pull-off force 138 N, and one season after relaunch the quality return rate fell to 0.7%. The cost was 14,000 pieces in stock downgraded with care labels changed piece by piece, a loss of about $156,900 (actual cost basis, with sold-goods returns at FOB), and shipments only resuming in week 8."

## 3. 2-minute version

### Situation
"The product was a fully elasticated fitted sheet, an order of 60,000 pieces, $870K in goods value. After launch, users found that after 8–10 washes the corners slipped off, the middle went slack, and it no longer fit a 14-inch mattress, with a verified quality return rate of 3.9%. Retested under the customer's cyclic stretch and laundering conditions, stretching to 1.5 times initial length for 5 cycles after 10 wash-and-dry cycles, recovery was only 58% against a customer requirement of 80% or more, and corner pull-off force was 72 N against a customer requirement of 110 N. By then about 46,000 pieces had sold, and there were another 14,000 in the warehouse."

### Task
"I had to restore the sheet's long-term fit without adding too much material, decide what to do with stock and sold goods, and find out whether the drying instruction on the care label had a basis."

### Action
1. **Containment and stratification**: finished goods from the same elastic lot and overlock line were frozen, and samples were taken stratified by size, color and workshop.
2. **Dismantle and measure to separate failure modes**: I measured initial elastic width, number of rubber strands, pre-stretch ratio, encasement width, stitch length and corner ply thickness, and looked at four modes separately: fatigue of the elastic itself, stitch slippage, fabric tearing and corner pattern mismatch.
3. **Find the root causes**: first, to meet the flat measurements, the pre-stretch ratio in sewing was too high, holding the rubber strands at high strain for long periods. Second, the encasement was too narrow, so after washing the stitching acted like a cut along the edge. Third, the care label said 'Tumble dry low', but pre-production verification only covered line drying, and retesting under low and medium tumble drying showed clear heat aging of the natural-rubber elastic. Consumers often use medium heat, and verification should cover reasonably foreseeable use. Fourth, shipments were tested only for static pull on new pieces.
4. **Correct and verify**: switched to a heat-aging-resistant elastic and set process windows for pre-stretch ratio, encasement width and stitch length. Corners use continuous encasement with reinforced backtacking, avoiding local stress peaks at the mattress corners. Verification was 10 cycles of the customer's AATCC 135 laundering program and drying conditions, followed by repeated mattress-fitting simulation. On the first 3 production lots of the new process, 5 pieces per lot, with both Queen and King covered.
5. **Handle the care label in three parts** (16 CFR 423): for new production, 10 cycles each of low and medium tumble drying gave 'Tumble dry low' a reasonable basis, so it was kept and the report filed. For the 14,000 in stock, retained samples were line-dried for 10 cycles to confirm line drying causes no further heat-aging damage, and a permanent care label was sewn onto each piece in the warehouse, changed to 'Line dry' with a 'Do not tumble dry' warning, with the packaging insert replaced too. The roughly 46,000 sold couldn't be relabeled, so after compliance counsel's assessment, the customer added 'line drying recommended' to the product page and customer-service scripts, and returns for slackness were handled under the original return policy.
6. **Deal with the stock**: unpicking the overlock damages the fabric edge, so the elastic couldn't be replaced on its own. After lot sampling, all of it was downgraded to the discount channel, with the product description stating the elastic recovery is lower than full-price goods."

### Result
"Across the 3 new-process lots, mean recovery after low-heat drying cycles was 86% (minimum 84%), mean corner pull-off force 138 N (minimum 126 N), and all four corners stayed on. After 10 medium-heat cycles, mean recovery was still 82%. One season after relaunch, the quality return rate fell from 3.9% to 0.7%. The cost: 14,000 pieces in stock downgraded, a net loss of about $120,000; at the 3.9% return rate about 1,800 sold pieces came back, $26,100 at FOB, with return logistics and handling of about $10,800. The total was about $156,900 (actual cost basis, with sold-goods returns at FOB), split 50% to the garment factory (pre-stretch ratio, encasement width) and 50% to the elastic supplier (insufficient heat-aging resistance). It took from the hold in week 1 to week 8 to resume shipments. The original care label lacked a basis, so downgraded stock was relabeled piece by piece, and a compliance assessment was done and filed for sold goods."

## 4. Follow-up questions and answer points

### 1. "Pull force passed at shipment. Why did corners still slip off after launch?"
- Shipments were tested only for static pull on new pieces, which can't detect fatigue after washing and drying. The problem was cyclic recovery after washing and repeated fitting at the corners, and neither was verified before production.
- The prevention measures make post-wash recovery and corner pull-off force bulk release conditions alongside new-piece measurements.

### 2. "How did you tell whether it was the elastic itself or the sewing?"
- First separate the four failure modes: fatigue of the elastic itself, stitch slippage, fabric tearing and corner pattern mismatch.
- Then measure each item: initial elastic width, number of rubber strands, pre-stretch ratio, encasement width, stitch length and corner ply thickness. The conclusion was that both sides had problems: the high pre-stretch ratio and narrow encasement were in sewing, and the insufficient heat-aging resistance was in the elastic, which is why the loss was split 50-50.

### 3. "The label said low heat. Why test medium heat too?"
- Consumers often use medium heat, and verification should cover reasonably foreseeable use, not just the gentlest condition on the label.
- The new elastic still had mean recovery of 82% after 10 medium-heat cycles, so new production kept 'Tumble dry low', with the report filed as a reasonable basis.

### 4. "About 46,000 pieces already sold. Should you recall, or report to the CPSC?"
- Compliance counsel assessed it as a defect in the reasonable basis for a care instruction, within the scope of the FTC Care Labeling Rule (16 CFR 423), not a CPSC product-safety or 15(b) reporting matter.
- Sold product can't be relabeled, so the customer added 'line drying recommended' to the product page and customer-service scripts, and returns for slackness were handled under the original return policy. The assessment, retest reports and correction records were filed.

### 5. "Why not rework the 14,000 in stock with new elastic?"
- Unpicking the overlock damages the fabric edge, so the elastic can't be replaced on its own. After lot sampling, all of it was downgraded to the discount channel, with the product description stating the recovery is lower than full-price goods.
- Retained samples from these goods, line-dried for 10 cycles, gave 76% recovery and 95 N corner pull-off force, still below the customer requirement, so it was a downgrade, not a release. The change to 'Line dry' with a 'Do not tumble dry' warning is because 423.6(b)(1)(v) requires warnings for procedures consumers could reasonably be expected to use that would harm the product.

### 6. "Was the new-process verification sample big enough?"
- The first 3 production lots of the new process, 5 pieces per lot, with both Queen and King covered, reporting the minimum as well as the mean: minimum recovery 84%, minimum corner pull-off force 126 N.
- It's not just lab data either. The quality return rate one season after relaunch was 0.7%.

### 7. "Why did it take 8 weeks to resume shipments?"
- Week 1, hold; weeks 2–3, dismantling, measurement and retesting through 10 wash-and-dry cycles; samples of the heat-aging-resistant elastic arrived in about 3 weeks; new-process verification (10 cycles plus mattress-fitting simulation) took about 2 weeks; shipments resumed in week 8.
- The longest step was sampling the heat-aging-resistant elastic, about 3 weeks.

## 5. Common mistakes

- **Calling 80% and 110 N regulatory limits**: both are customer requirements. The legal requirement here is the 16 CFR 423 Care Labeling Rule, which covers whether care instructions have a reasonable basis.
- **Calling the care label problem a CPSC safety issue**: counsel's assessment was that it falls under the FTC Care Labeling Rule and doesn't involve CPSC 15(b) reporting.
- **Saying "low heat on the label was wrong, so everything changed to line dry"**: only the downgraded stock changed to 'Line dry'. New production switched elastic and had drying verification, so 'Tumble dry low' has a basis and stays.
- **Putting it all on the elastic supplier**: the high pre-stretch ratio and narrow encasement were in the garment factory, and insufficient heat-aging resistance was in the elastic supplier, so the loss was split 50-50.
- **Saying the downgraded stock "passed the retest"**: after line-drying cycles, recovery was 76% and corner pull-off force 95 N, below the customer requirement, which is why it was downgraded.
- **Talking only about results and skipping the cost**: 14,000 pieces in stock downgraded, about $156,900 in losses, and shipments only resuming in week 8. Bring all of these up yourself.

## 6. Debrief: if I did it again

- The drying instruction on the care label should have had a verified basis before sale. Writing 'Tumble dry low' on the label while verifying only line drying is a gap in verification design, not just a supplier problem.
- Releasing on static pull of new pieces alone left the risk of post-wash fatigue to consumers. Post-wash recovery and corner pull-off force should have been release conditions from project start.
- The pre-stretch ratio was controlled by operator feel, which is how it got overstretched to hit the flat measurements. Recording the actual pre-stretch ratio on the first production piece should have been in place from the start.
