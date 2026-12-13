---
case: "APP-006"
version: "1.1.0"
updatedAt: "2026-12-12"
---
# STAR Script: APP-006 Non-iron shirts: twist, collar shrinkage and sleeve-length drift after laundering

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-006).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a time goods passed outbound inspection but had problems once consumers got them." | Designing release conditions, root cause analysis | The measurement report only had before-wash data, so after-wash twist and collar change had no release condition |
| "One product had several defects at once. How did you separate their causes?" | Stratified verification, matching cause to effect | Twist matched skew, the sleeve-length difference matched compactor variation, the collar matched interlining shrinkage: three symptoms, each with its own cause |
| "How did you grade and dispose of goods in stock and in work in progress?" | Disposition decisions, cost awareness | Tiered by finishing-lot skew; replacing the interlining only fixes the collar and can't correct twist |

## 2. 30-second version

"We had a 100% cotton non-iron shirt, an order of 58,000 pcs. Every outbound measurement was within spec, but after the first lot reached stores, complaints centered on twist after washing and a tighter collar. After 3 washes on the customer's AATCC 150, twist was 6.5% against a customer limit of 4%, and collar change was −2.6% against ±1.5%. Stratified testing confirmed three causes: the skew straightener wasn't on during heat-setting, the compactor was varying, and the garment factory had swapped the collar interlining to cut cost without approval, and it didn't match the collar fabric's shrinkage. After the fix, representative lots had 1.8% twist and −0.8% collar change. The cost was a loss of about $260,000, about 45% borne by the fabric mill and about 55% by the garment factory, 4,400 pcs returned to the factory, 9,700 pcs discounted or downgraded, and shipments only restarted in week 7."

## 3. 2-minute version

### Situation
"This was a 100% cotton non-iron shirt, an order of 58,000 pcs at FOB $25, $1.45M in goods. After the first lot reached stores, complaints centered on the side seam twisting forward after washing, a tighter collar, and left and right sleeves of different lengths. After 3 washes on AATCC 150, the customer's garment home laundering procedure, then measuring per AATCC 179: twist was 6.5% against a customer limit of 4% or less, collar change was −2.6% against ±1.5%, and sleeve-length change was −3.1% against ±3%. And every before-wash outbound measurement was within spec. At that point there were still 9,600 pcs at the US DC and 12,000 pcs in work in progress at the factory."

### Task
"I had to find how the fabric, finishing and trims were stacking up, stabilize after-wash dimensions, and decide what to do with the DC stock and the factory's work in progress."

### Action
1. **Freeze first**: we stopped cutting from the same greige lot, froze the remaining 9,600 pcs at the DC, and paused downstream operations on the 12,000 pcs in work in progress at the factory.
2. **Test by layer**: we stratified by loom, finishing lot and color, and measured construction, width, skew and residual shrinkage on the greige, the finished fabric, the cut panels and the garments. We reproduced the customer's washing, drying and ironing conditions so we wouldn't mistake differences in home care for a process cause.
3. **Match each symptom to its cause**: skew varied between 2% and 6% across finishing lots, and the skew straightener wasn't switched on during heat-setting. After washing, the fabric went back to its original skew and the side seam twisted with it, which was the main source of twist. Compactor overfeed and blanket pressure were varying, so the warp residual shrinkage differed by 1.5 percentage points across widths in the same lot, which made the left and right sleeves different lengths. We took the collars apart and tested the layers: after washing, the collar fabric shrank 1.2% in the warp and the fusible interlining 3.8%, so the interlining pulled the collar tight and made it smaller. The garment factory's purchasing had switched to this interlining to cut cost, with no change process, no brand approval and no after-wash shrinkage matching test. Tracing interlining receiving records showed the whole first lot used the substitute, while another line at the factory was still using the original approved interlining.
4. **Correct and verify**: greige skew, width and residual shrinkage came under incoming control, and the skew straightener was switched on during heat-setting, with a target of 2% or less. We recalibrated compactor overfeed, blanket pressure and speed, and set process windows by loom source. We went back to the original approved interlining, or one whose shrinkage is within 1 percentage point of the collar fabric, and wrote that into the tech pack. Garments are washed 3 times on AATCC 150, recording twist, collar, chest, sleeve length and appearance each time.
5. **Dispose of goods by tier**: we sampled DC stock in skew tiers. At the factory, 7,000 pcs didn't have collars attached yet, but the panels had already been cut on the original fabric's skew, so replacing the interlining could only fix the collar. So we tiered them by finishing-lot skew first. About 4,300 pcs with skew of 3% or less got new interlining, and 5 pcs from each finishing lot were washed 3 times and retested for twist, collar and left/right sleeve length, released only if all three passed. About 2,700 pcs with skew above 3% got no interlining labor and were downgraded directly. The 5,000 finished pcs were sampled by finishing lot and interlining receiving lot: 3,200 pcs with the original approved interlining and skew of 3% or less passed all three and were released, and the other 1,800 were downgraded."

### Result
"Representative lots went from 6.5% to 1.8% twist after washing, with −0.8% collar change and −1.5% sleeve-length change, all within the customer's requirements. The 4,300 pcs with replaced interlining retested at 2.4–3.6% twist, −0.6% to −1.1% collar and −1.2% to −2.3% sleeve length, and every finishing lot was released. The cost was a loss of about $260,000 in actual cost. 4,400 pcs returned from the DC to the garment factory were $110,000 at FOB. 5,200 pcs at the DC with skew of 3% or less passed twist but were still out on collar, so with the customer's agreement they were sold in a discount channel with an updated product description, at a 40%-of-FOB allowance, $52,000. Interlining rework and retesting were $19,250 in actual spend. And 4,500 pcs downgraded at the factory were $78,750 at 70% of FOB. The loss was split by root cause. The fabric mill was nominated by the brand, and skew and compacting were the mill's. The supply contract says the garment factory bears unapproved material substitutions, so the interlining problem was the factory's. In total that was about $118,000 for the mill (about 45%) and about $142,000 for the factory (about 55%). Shipments only restarted in week 7 after the freeze. On the system side, after-wash dimensions and twist are now part of PP sample and bulk first-article approval, and any trim substitution has to go through an ECN with an after-wash shrinkage matching test."

## 4. Follow-up questions and answer points

### 1. "Every outbound measurement passed. How did you know consumers didn't just wash them wrong?"
- The wash used AATCC 150, the customer's garment home laundering procedure, and the investigation also reproduced the customer's washing, drying and ironing conditions specifically to rule out home care differences.
- And each of the three symptoms had matching measurement evidence in the fabric and trims. We didn't assign causes by guessing.

### 2. "Some say the non-iron resin concentration was too high, restricting recovery and shrinking the collar. What do you think?"
- That doesn't hold up. Resin cross-linking reduces after-wash shrinkage; it doesn't make the collar smaller.
- The collar's cause was in its construction: after washing the collar fabric shrank 1.2% in the warp and the interlining 3.8%, so the interlining pulled the collar tight.

### 3. "With three symptoms at once, how did you avoid mixing up the causes?"
- We stratified by loom, finishing lot and color, and tested the greige, finished fabric, cut panels and garments to see at which step each problem first appeared.
- Twist matched skew: 2–6% skew across finishing lots, with no skew straightening during heat-setting. The sleeve difference matched the compactor: warp residual shrinkage differed by 1.5 percentage points across widths in the same lot. The collar matched the interlining: we took collars apart and tested the collar fabric and interlining separately.
- The fourth cause was a missing release condition: the measurement report only had before-wash data, so none of this surfaced before shipping.

### 4. "Why not replace the interlining on all the work in progress?"
- The panels had already been cut on the original fabric's skew. Replacing the interlining only fixes the collar. It can't correct twist, and it can't remove the sleeve difference from compactor variation.
- So we tiered by finishing-lot skew first. About 4,300 pcs with skew of 3% or less got new interlining, 5 pcs per finishing lot were washed 3 times, and they were released only if twist, collar and sleeve length all passed. About 2,700 pcs with skew above 3% couldn't meet the twist requirement after washing, so we didn't spend interlining labor on them.

### 5. "The 5,200 pcs at the DC passed twist. Why couldn't they be sold normally?"
- Finishing lots with skew of 3% or less had twist of 4% or less after washing, but the collar was still out of tolerance. That's an interlining problem, and you can't replace interlining at the DC.
- With the customer's agreement they were sold in a discount channel with an updated product description, at a 40%-of-FOB allowance, $52,000. The other 4,400 pcs failed both twist and collar and went back to the garment factory.

### 6. "That's a big loss. Who paid for it?"
- About $260,000 at actual cost: $110,000 in returns, $52,000 in allowance, $19,250 in rework and retesting, and $78,750 in downgrades.
- It was split by tier and root cause. The fabric mill was nominated by the brand, so skew and compacting were the mill's. The supply contract says the garment factory bears unapproved material substitutions, so the interlining problem was the factory's.
- The $52,000 DC allowance and $19,250 interlining rework, which were collar-only, went to the factory. The $47,250 for downgrading the 2,700 pcs with excess skew went to the mill. The $110,000 in returns and the $31,500 in finished-goods downgrades, where both defects were present, were split in half.
- In total that was about $118,000 for the mill (about 45%) and about $142,000 for the factory (about 55%). The factory took the returned goods value first and then recovered its share from the mill.

### 7. "The garment factory swapped the interlining to save cost. How did you handle that supplier issue?"
- The problem wasn't saving cost in itself. It was that the factory switched models without the change process or brand approval, and without an after-wash shrinkage matching test. The supply contract says the factory bears the consequences of unapproved material substitutions, so the interlining loss went to the factory.
- So what we changed was the rules: any trim substitution like interlining has to go through an ECN with an after-wash shrinkage matching test, and "interlining-fabric shrinkage match" went into the tech pack, with interlining shrinkage within 1 percentage point of the collar fabric.

## 5. Common mistakes

- **Calling customer requirements regulations**: twist of 4% or less, collar ±1.5% and sleeve length ±3% are all customer requirements. AATCC 150, AATCC 179 and AATCC 135 are test methods; no regulatory limits are involved in this case.
- **Explaining the smaller collar with non-iron resin**: resin cross-linking reduces after-wash shrinkage, so that explanation was ruled out. The collar got smaller because the interlining and collar fabric shrinkage didn't match.
- **Merging the three causes into one**: twist came mainly from skew, the sleeve difference from compactor variation, and the collar from the interlining. Replacing interlining can't fix twist, which is exactly why the work in progress had to be tiered by skew first.
- **Mixing up the test methods**: garment washing follows AATCC 150, twist is measured per AATCC 179, and fabric residual shrinkage is tested per AATCC 135 at incoming.
- **Saying the 5,200 pcs at the DC were released as good**: they passed twist but were out on collar, so they were sold in a discount channel, and that counts as cost.
- **Presenting the interlining swap as our own purchasing decision**: the garment factory's purchasing changed it without approval, so "unauthorized substitution" holds, and the interlining loss went to the factory under the contract.
- **Talking only about results and skipping the cost**: a loss of about $260,000, 4,400 pcs returned, 9,700 pcs discounted or downgraded, and shipments only restarting in week 7. Bring these up yourself.

## 6. Debrief: if I did it again

- The measurement report should have recorded both before-wash and after-wash data from the start, with after-wash twist and key-point changes written into PP sample and first-article release conditions. The problem might have surfaced before shipping.
- When the garment factory swapped the interlining, it should have gone through the change process, been approved by the brand, and had one after-wash shrinkage matching test. The collar problem could have been stopped before the swap.
- Skew and residual shrinkage should have come under incoming control earlier, with the process center values reconfirmed whenever finishing equipment changes shift, blanket or recipe, instead of waiting until garments were washed to find lot-to-lot variation.
