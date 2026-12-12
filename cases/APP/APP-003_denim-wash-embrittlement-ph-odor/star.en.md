---
case: "APP-003"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: APP-003 Vintage-wash jeans: embrittlement, acidic residue and odor

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:APP-003).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "Tell me about a major quality problem you only found after the goods reached the customer. How did you handle it?" | Disposition decisions, loss and responsibility | The strength loss was irreversible and rewashing couldn't save it, so the goods were rejected and recycled under the contract, with the loss borne by the garment supplier responsible for washing |
| "One problem had several failing items at once. How did you find the root cause?" | Root cause analysis, comparison trials | Embrittlement and pH/odor were two separate cause chains: stacked oxidation steps vs. too little rinsing after neutralization |
| "A supplier changed process parameters on its own. How do you stop that from happening again?" | Change management, process control | Wash recipes became controlled parameters under ECN, pH is tested on every load, and tear is tested on every wash lot before packing |

## 2. 30-second version

"60,000 pairs of vintage distressed jeans reached the US DC, and the customer's third-party lab failed them. Tear strength in the knee destroyed area was 1.3 lbf against a requirement of at least 2.0. pH was 4.2 against a customer spec of 5.5–7.5. And there was a clear sulfur, acidic smell when you opened the bag, rated grade 3.5. First I retested every wash lot and confirmed they all failed on strength, and that the cellulose had been oxidized and degraded, so rewashing couldn't save them. We rejected them under the contract and had them recycled. Then comparison trials showed the embrittlement came from excess potassium permanganate, extended ozone and heavy stone washing stacked together, and the pH and odor came from too little rinsing after neutralization. We remade 40,000 pairs with a new process: destroyed-area tear of 2.6–3.0 lbf, average pH 6.6, odor grade 1 or below. The cost was a loss of about $1,740,000, borne by the garment supplier responsible for washing in 4 installments under the contract, and the replacement order took about 9 weeks to reach the DC."

## 3. 2-minute version

### Situation
"These were men's heavyweight vintage distressed tapered jeans in 13.5 oz all-cotton denim. The order was 60,000 pairs at FOB $28, $1,680,000 in goods. The wash was enzyme stone wash plus a localized potassium permanganate (PP) spray for the hand-sand look, ozone fading, then neutralization with sodium bisulfite. When the goods reached the US DC, the customer's third-party lab sampled them and four items failed. Destroyed-area tear was 1.3 lbf against at least 2.0, and the body was 3.0 lbf against at least 3.5; in wear trials, the edge of a hole tore as soon as you pulled it. pH was 4.2 against a customer spec of 5.5–7.5. Odor was rated grade 3.5 on the customer's sensory procedure, against grade 2 or below. And wet crocking was grade 1.5 against a customer requirement of at least 2.0."

### Task
"First I had to decide whether these 60,000 pairs could be saved, then find the root cause so the replacement order could ship safely."

### Action
1. **Freeze and retest by wash lot**: the DC froze all 60,000 pairs, the laundry stopped using the process, and every PO in the wash was paused. Under the original process, wash lots were split by PO and color, about 7,500 pairs each. We tested all 8 wash lots: destroyed-area tear was 1.1–1.6 lbf and body tear 2.8–3.2 lbf, so every lot failed.
2. **Decide whether rework was possible**: rewashing could improve pH and odor, but the tear strength loss came from the cellulose being oxidized and degraded, which rework can't reverse, and rewashing in the US wouldn't fix strength either. So we didn't do a rewash that wouldn't work. We rejected them under the contract, had the brand identification removed under third-party supervision, recycled the fiber and got a disposal certificate.
3. **Pin down the embrittlement cause with a comparison trial**: on the same fabric, using the actual bulk parameters (PP at 5.5%, ozone time 40% longer than the process card), we ran three groups: stone wash only, stone wash + PP, and stone wash + PP + ozone. Body tear was 4.6, 3.8 and 3.0 lbf, and that stacking matched the bulk. A control group at the process card parameters (PP at 2.5%, card ozone time) gave 3.9 lbf body and 2.2 lbf destroyed area, both passing. The main cause was the laundry using too much PP and extending ozone on its own. But the process card also had a thin margin: the destroyed area was only 0.2 lbf above the requirement.
4. **Find the source of the pH and odor**: the laundry had cut neutralization from 20 minutes to 8, followed by just one cold rinse, without proper rinsing and without adjusting pH in the final bath. Leftover sulfite and acidic residue gave off a sharp smell in sealed packaging under the heat of ocean shipping. I didn't draw a conclusion from smell alone. We confirmed sulfur-containing volatiles with a residual sulfite test and headspace GC-MS.
5. **Rebuild the process and make the replacement order**: most of the hand-sand and whiskers moved to laser, with laser energy and pattern density also set by tear testing. Where PP stayed, concentration was locked at 2.5% or below, with spray amount controlled by weight. Ozone was locked to the process card and logged for every load. PP residue was now cleared by reduction with hydrogen peroxide under mildly acidic conditions, followed by two hot rinses, with pH adjusted to 6–7 in the final bath. We added a soaping step to remove loose dye and improve wet crocking. The replacement order used the same denim the mill kept in stock, so there was no need to spin, dye and weave again."

### Result
"Every load of the 40,000 pairs on the new process was verified: destroyed-area tear 2.6–3.0 lbf, body 4.2–4.6 lbf; pH 6.3–6.9 with an average of 6.6 and a Cpk of 1.9; odor grade 1 or below; wet crocking grade 2.0–2.5. Over 12 weeks after the replacement reached stores, the quality return rate was 0.7%, of which 0.4% was related to tearing or smell. The cost was heavy. All of the original 60,000 pairs were rejected and recycled. The rejected goods were $1,680,000 at FOB, plus about $60,000 in actual disposal and logistics spend, so about $1,740,000 in actual cost in total. Under the contract, the garment supplier responsible for washing bore it, deducted from later payments in 4 installments. The customer set the replacement quantity at 40,000 pairs, and it took about 9 weeks from confirming the order to reach the DC. On the system side, we issued SOP-WASH-028, which makes PP concentration, ozone time, and the neutralization and rinsing steps controlled parameters, so any change has to go through an ECN."

## 4. Follow-up questions and answer points

### 1. "pH and smell can both be improved by rewashing. Why not rewash in the US and save them?"
- Rewashing only fixes pH and odor, not strength. The tear loss came from cellulose being oxidized into oxycellulose and its degree of polymerization dropping, which is irreversible.
- All 8 wash lots failed on retest, and the best destroyed-area result was only 1.6 lbf, so there was no lot we could pick out and release. A rewash would just cost more money and still fail.

### 2. "How do you prove it was three steps stacking, not just heavy stone washing or the fabric itself?"
- The key is the group comparison: same fabric, actual bulk parameters, 4.6 lbf with stone wash only, 3.8 with PP added, 3.0 with ozone on top. Each oxidation step takes another chunk off, and that matches the bulk results.
- Then a control group at the process card parameters gave 3.9 lbf body and 2.2 lbf destroyed area, both passing. The fabric and the process route can do it; the problem was the excess.

### 3. "If following the process card passes, why make a big switch to laser?"
- The responsibility finding doesn't change: following the card would have met the requirement, and the excess was the laundry's own change.
- But the card's margin was too thin. The destroyed area was only 0.2 lbf above the requirement, so a little variation would drop it below. So we used laser for most of what PP did, to cut chemical oxidation.
- Laser isn't damage-free either. It works by ablating the surface indigo, which causes local charring and strength loss, so laser energy and pattern density also need a window set by tear testing.

### 4. "How did you characterize the odor? Did you just smell it?"
- The sensory rating followed the customer's procedure, with 3 trained assessors scoring on a 0–4 scale. That's the basis for pass or fail.
- But you can't tell from smell whether it's SO₂ or H₂S. In this case we confirmed sulfur-containing volatiles with a residual sulfite test and headspace GC-MS, then matched that to the process records showing neutralization cut from 20 minutes to 8 with just one cold rinse.

### 5. "You said Cpk 1.9 for pH. Why no Cpk for tear?"
- pH is continuous data, and we first confirmed the pH meter's measurement system %GRR was 6%. The new process defines a wash lot as 10 consecutive loads of the same recipe on the same shift, about 1,300 pairs, so the 40,000 pairs made 30 wash lots. Two readings per lot formed a subgroup, the process was stable, the average was 6.6 and the Cpk was 1.9.
- Tear is a destructive test with a limited sample size, so forcing a Cpk wouldn't mean anything. For now we release on "every lot passes, plus the minimum value."

### 6. "A loss of about $1.74 million. Why would the supplier accept that?"
- It rests on the contract and the root cause evidence. The control group showed production to the process card would have passed, and the excess PP, extended ozone and shortened neutralization were all the laundry's own changes, made without telling the customer and without testing tear before shipping.
- The loss was counted at actual cost (rejected goods at FOB, disposal and logistics at actual spend). The garment supplier responsible for washing bore it, deducted from later payments in 4 installments, approved by Sourcing, Finance and Legal.

### 7. "How did you get the replacement order down to 9 weeks?"
- It could move that fast because the 13.5 oz denim is a year-round brand fabric. The mill kept about 70,000 yards on hand, and the replacement needed about 60,000, so there was no need to spin, dye and weave again.
- Week 1 was allocating and retesting the fabric, plus validating the laser window and tear on fabric swatches. Weeks 2–4 were cutting and sewing. Weeks 4–5 were washing on the new process with testing lot by lot. Weeks 6–9 were ocean freight, customs clearance and receiving at the DC.

## 5. Common mistakes

- **Calling pH 5.5–7.5 a US legal limit**: it's the customer's release standard, and the case says clearly that it isn't a US legal limit.
- **Calling wet crocking of grade 2.0 or better a general standard**: it's a customer requirement, a relaxed one that's common for indigo denim. Don't present it as a regulation or a threshold for all products.
- **Saying the embrittlement was "too much stone washing" or "bad fabric"**: the main cause was the laundry using too much PP (5.5% vs. 2.5% on the process card) and extending ozone time by 40%. Heavy stone washing then did further mechanical damage to fibers already weakened by oxidation. The thin margin on the process card amplified the risk, but it wasn't the main cause.
- **Merging the two cause chains into one**: embrittlement came from stacked oxidation steps; low pH and odor came from too little rinsing after sodium bisulfite neutralization; poor wet crocking came from not rinsing out loose dye and lint.
- **Saying "the rewash saved them"**: the original 60,000 pairs weren't saved. They were rejected and recycled. What we got right was the 40,000-pair replacement.
- **Calling hydrogen peroxide a bleach here**: in this case its job is to clear manganese dioxide by reduction, and dose and temperature have to be controlled, because too much damages the fiber further.
- **Talking only about results and skipping the cost**: a loss of about $1,740,000, the replacement quantity set at 40,000 pairs, and about 9 weeks to reach the DC. Bring these up yourself.

## 6. Debrief: if I did it again

- PP concentration, ozone time and neutralization time in the wash recipe should have been controlled parameters from the start, with changes going through an ECN. Then the supplier wouldn't have had room to push them up for a stronger look.
- Tear strength should have been tested before shipping, with a sealed-bag odor rating. The problem would have been stopped at the factory instead of found at the US DC.
- The process card's margin should have been assessed when it was finalized. A process where the destroyed area is only 0.2 lbf above the requirement is fragile to begin with, and using laser to cut chemical oxidation should have been considered in development.
