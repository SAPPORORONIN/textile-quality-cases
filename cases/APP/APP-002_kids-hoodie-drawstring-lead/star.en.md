---
case: "APP-002"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-002 Children’s hoodies detained at port for hood drawstrings and lead in zipper-pull coating

> Practice script. This is a sample case, and "I" in the script means the QA and compliance lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-002).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Have you handled a quality crisis involving regulations or a customs detention? What was your logic?" | Compliance crisis handling, understanding of regulations | Applied to recondition under CPSA Section 17, reworked every piece, retested and reissued the CPC |
| "You had third-party testing and a CPC. Why did it still go wrong?" | Root cause analysis, what a certificate rests on | The test samples and the bulk trims weren't the same lot or from the same processor; the zipper maker outsourced the coating without telling anyone |
| "One style had two different kinds of problems at once. How did you handle each?" | Splitting the problem, preventing recurrence | Drawstrings are stopped by design rules and sign-off; coating lead is stopped by testing trims by color and lot |

## 2. 30-second version

"We had a children's hoodie in sizes 4–12, an order of 120,000 pcs. CPSC sampled the first 40,000 pcs at the Port of Long Beach and found two violations. The hood had a drawstring, and for 2T–12 upper outerwear that's a substantial product hazard under 16 CFR 1120.3, regardless of length. And the green zipper-pull coating had 240 ppm lead, over the CPSIA limit of 90 ppm. With our lawyer, I filed a reconditioning application within the legal deadline. Once it was approved, we removed every drawstring in the bonded warehouse, closed the holes, replaced the pulls and had each piece independently checked. Lead retested below 10 ppm and we reissued the CPC. The goods at port were released after about 7 weeks of detention, and the 80,000 pcs at the factory shipped 3 weeks late after a construction change. Direct cost was about $340,000, the zipper maker bore the part tied to the outsourced coating, and the goods at port missed the first floor set, with some sold at promotional prices."

## 3. 2-minute version

### Situation
"This was a children's fleece full-zip hoodie in sizes 4–12, a children's product under CPSIA. The order was 120,000 pcs at FOB $15, $1,800,000 in goods. By then electronic filing of certificates under 16 CFR 1110 was already in effect, so the first 40,000 pcs entered with the original CPC data filed with the entry, and CPSC sampled them at the Port of Long Beach. The notice of violation named two things: a 14-inch drawstring through the hood with hard cord stops on both ends, and 240 ppm total lead in the green coating on the metal front zipper pull, against a limit of 90 ppm. Another 40,000 pcs were already packed at the factory and 40,000 were in production. All three lots used the same style and the same lot of green zipper pulls."

### Task
"I was the QA and compliance lead. I had to put together a disposition plan within the deadline under CPSA Section 17, and separately find two gaps: why the CPC didn't catch the coating lead, and why the design and sign-off process didn't catch the drawstring. The drawstring falls under the 15(j) rule in 16 CFR 1120.3, which third-party testing and the CPC don't cover, so it can only be stopped by design rules and physical checks."

### Action
1. **Contain first and widen the search**: our lawyer filed the reconditioning application, and the goods stayed in the customs bonded warehouse awaiting approval. The 40,000 packed pcs at the factory stopped shipping and were red-tagged and isolated, and the 40,000 in production stopped. We sealed 150,000 green zipper pulls from the same lot, sent the zipper maker a quality notice and preserved the evidence. After keeping evidence samples, we sent the rest back to the zipper maker for scrap at its cost under the contract. We confirmed no other lot of this style had entered for sale, and sent every other children's style supplied by that zipper maker for testing.
2. **Find each root cause on its own track**: the children's pattern had been graded straight down from an adult style in the same collection, with no separate tech pack. Merchandising approved the PP sample for appearance with no compliance person involved, and the PLM didn't trigger the drawstring rule by product type and size range. For the coating lead, the main zipper maker had outsourced the coating step to a small coating shop in peak season without telling anyone, while the pre-production test behind the CPC used same-color samples the main zipper maker had made itself. So the test samples and the bulk trims weren't the same lot or from the same processor.
3. **Recondition the goods at port under supervision**: we only started after CPSC gave written consent, about 4 weeks later. Every drawstring and cord stop was pulled out, isolated and destroyed, and the drawstring holes were closed per the approved plan. The zipper teeth tested fine, so we replaced only the pulls. We trialed it on 200 pcs first, checking repeated open and close, top-stop pull strength and appearance, before doing the full run. An independent verifier confirmed every single piece. ANSI/ASQ Z1.4 sampling was only used to audit the rework quality, not to replace the piece-by-piece check.
4. **Change the construction for the factory goods**: PDD issued an ECN changing the children's hood to an elastic-bound hood with no drawstring at all. We switched to same-color zipper pulls that had passed third-party testing, and tested each color of each new supplier lot. The packed goods were unpacked and reworked, and the goods in production were made with the new construction.
5. **Retest and recertify**: we sampled by color, zipper-pull lot and representative garment. A CPSC-accepted lab measured coating lead below 10 ppm, and zipper function and top-stop pull strength passed. We reissued the CPC on that basis. For the goods at port, we updated the filed certificate data as CBP and CPSC directed, and later shipments filed the new CPC data electronically with the entry.
6. **Prevent recurrence in the system**: the PLM now triggers the drawstring rule by product type and size range. Every color and every production lot of coated children's trims goes to a CPSC-accepted lab, and the garment factory's IQC uses XRF as a risk screen. Trim supplier contracts now say outsourcing any process needs prior written approval, with damages for breach. The tech pack and PP sample now have a compliance sign-off box.

### Result
"The 40,000 pcs at port were released with written consent after about 7 weeks of detention, with coating lead retested below 10 ppm and the CPC reissued. The goods never entered US commerce, and after legal review no market recall was triggered. The 80,000 pcs at the factory shipped under the new CPC, 3 weeks behind the original plan. I'd be clear about the cost: about $250,000 for reconditioning in the bonded warehouse, air-freighted zipper pulls, storage and port delays, testing and legal fees, plus about $90,000 for factory rework and delay, so about $340,000 in actual spend. The zipper maker bore the part tied to the outsourced coating under the contract. The goods at port missed the first floor set; the customer agreed to a later floor set, and some sold at promotional prices. We also tested every other children's style from the same zipper maker."

## 4. Follow-up questions and answer points

### 1. "The drawstring was only 14 inches. Why not just cut it shorter?"
- For 2T–12 children's upper outerwear, a hood or neck drawstring is itself a substantial product hazard under 16 CFR 1120.3, regardless of length.
- So the fix was removing the drawstring and cord stops and closing the drawstring holes so nothing could be threaded back in. New production switched to an elastic-bound hood, which removes the drawstring by design.

### 2. "You had third-party testing and a CPC. Why was the coating lead still over the limit?"
- The test behind the CPC was done before production on same-color samples the main zipper maker made itself. But the zipper maker outsourced the bulk pull coating to a small coating shop without telling anyone, so the test samples and the bulk trims weren't the same lot or from the same processor.
- That's more fundamental than "a small subcontractor": what the certificate rested on didn't match the actual bulk. So the prevention is testing every color and every production lot of coated children's trims, and requiring prior written approval for any outsourcing.

### 3. "Once goods are detained, what happens to them? What were your options?"
- Under CPSA Section 17, noncompliant goods are refused entry. The importer can apply to recondition them under bond, supervised by CPSC and Customs. Goods that aren't reconditioned are destroyed by default, unless export is permitted on application.
- We filed the reconditioning application within the deadline, laying out the rework method, location, staff, verification and retest plan, and we only started after written consent. A penalty isn't an automatic result of detention, so don't say a fine was certain.

### 4. "For the 40,000 pcs at port, why check every piece instead of AQL sampling?"
- The drawstring and the coating lead are both S = 10 violations. Every single piece has to be confirmed: drawstring removed, holes closed, pull replaced.
- So an independent verifier confirmed and recorded each piece. ANSI/ASQ Z1.4 sampling was only used to audit the rework quality, not to replace the piece-by-piece check.

### 5. "Why replace only the zipper pull and not the whole zipper?"
- The zipper teeth are brass, they tested fine, and the problem was only the green coating on the pull.
- Replacing the pull means removing the top stop and pressing it back on, so we trialed it on 200 pcs first, checking repeated open and close, top-stop pull strength and appearance, and only ran the full batch after that passed.

### 6. "If XRF screening passes, can you use that to release the goods?"
- No. XRF is a risk screen at the garment factory's IQC, and a positive or borderline result has to be confirmed with the CPSC method.
- A CPC is issued on a test report from a CPSC-accepted lab. In this case too, we reissued the CPC based on a new third-party test report.

### 7. "Are hood drawstrings banned for sizes 14–16 too?"
- Hood and neck drawstrings on sizes 14–16 aren't within the scope of 16 CFR 1120.3 or ASTM F1816. That part follows the customer's requirements and internal rules, and this customer's manual bans them too.
- Waist and hem drawstrings on 2T–16 get a separate ASTM F1816 review. Keep legal requirements and customer requirements separate when you talk about it.

## 5. Common mistakes

- **Calling the drawstring issue "too long"**: for 2T–12 upper outerwear, a hood or neck drawstring is a substantial product hazard regardless of length.
- **Thinking the CPC covers drawstrings**: drawstrings fall under the 15(j) rule, outside what third-party testing and the CPC cover. They have to be stopped by design rules, compliance sign-off and physical checks.
- **Calling the 14–16 drawstring ban a regulation**: that range is outside 16 CFR 1120.3 and ASTM F1816; it's a customer manual and internal rule requirement.
- **Stopping the root cause at "the supplier secretly outsourced"**: the deeper causes are that the CPC test samples didn't match the bulk trims, and there was no rule to test trims by color and lot.
- **Calling the detention a recall or a certain penalty**: the goods never entered US commerce, and after legal review no recall was triggered. A penalty isn't an automatic result of detention.
- **Talking only about the release and skipping the cost**: about $340,000 in direct cost, about 7 weeks of detention, factory goods 3 weeks late, the missed first floor set and some promotional sales. Bring these up yourself.

## 6. Debrief: if I did it again

- When a children's style is graded down from an adult one, it should get its own tech pack, with a compliance person approving the PP sample. The drawstring would have been caught at sampling.
- CPC test samples should be pulled from the bulk trims by color and lot, not taken from samples the supplier made before production. Then the certificate actually matches the bulk.
- Trim supplier contracts should say from day one that outsourcing a process needs prior written approval, with XRF risk screening at IQC, so unreported outsourcing shows up sooner.
