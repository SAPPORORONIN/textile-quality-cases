---
case: "RM-006"
version: "1.1.3"
updatedAt: "2026-12-12"
---
# STAR Script: RM-006 Elastic covered yarn lot mix-up causing knit fabric barre and dimensional instability

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-006).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "What incoming raw material problems have you run into?" | Incoming quality, root cause tracing | The barring traced back to the knitting mill warehouse storing 20D and 30D covered yarn together |
| "How did you disposition nonconforming fabric that was already dyed?" | Disposition decisions, grading logic | 8 tonnes graded into three levels by barring severity: released, downgraded and redirected, scrapped |
| "How do you stop the same problem happening at other knitting mills?" | System improvement, supplier management | Warehouse segregated by core yarn spec, incoming linear density spot checks, sample fabric knit before switching lots |

## 2. 30-second version

"A 25-tonne nylon/spandex weft-knit (circular-knit) stretch fabric showed barring after the first 8 tonnes were dyed. Stretch recovery in the mixed-yarn areas after 10 wash-dry cycles was only 72% against a customer requirement of ≥ 85%, and area shrinkage after 1 wash-dry cycle was 8.2% against ≤ 5%. I traced the cause to the knitting mill warehouse storing two lots of covered yarn, with 20D and 30D cores, together; the nylon sheath was the same and you couldn't tell them apart by eye. The 8 dyed tonnes were dispositioned in three grades, the remaining 17 tonnes of yarn were spot-checked cone by cone to confirm pure 30D before normal production, and we set up segregation by core linear density and incoming spot checks. On new lots, recovery averaged 91% and area shrinkage 3.5%. The cost was about $88,300 in scrap, downgrade and replacement knitting losses, and delivery slipped about 2 weeks."

## 3. 2-minute version

### Situation
"The fabric was a 78% nylon / 22% spandex weft-knit (circular-knit) stretch fabric, 200 GSM, for women's yoga pants and athletic leggings. Bulk was 25 tonnes of fabric, about 90,000 garments worth about $2,250,000. When the first 8 tonnes came out of dyeing, visual inspection found visible barring on nearly half the fabric (about 48% after grading roll by roll): light and dark stripes every 3–20 cm or so along the weft, rated visually at 3.5–4.0 in a D65 light box. Stretch recovery in the barred areas (wale direction, 50% elongation, after 10 wash-dry cycles) was only 72%, against 89% in non-barred areas; area shrinkage in the mixed-yarn areas after 1 wash-dry cycle per AATCC 135 was 8.2%. These were all customer requirements: recovery ≥ 85%, area shrinkage ≤ 5%, no visible barring."

### Task
"I was Material QA and led this issue. I had to find what caused the barring, decide what to do with the 8 dyed tonnes, and make sure the remaining 17 tonnes didn't have the same problem."

### Action
1. **Stop the machines first**: the knitting mill stopped every circular knitting machine using that yarn lot until the yarn lots were confirmed.
2. **Trace the root cause**: in weft-knit stretch fabric, each course is knit from the covered yarn of a single feeder, and its stretch is controlled by that one spandex filament. 20D areas have lower stretch, looser loops and less dye uptake, so they're lighter; 30D areas have higher stretch, tighter loops and more dye uptake, so they're darker, and after dyeing that becomes barring along the weft. The greige fabric is white, so it isn't visible during knitting. The direct cause was that both lots of covered yarn had the same 40D/34F semi-dull nylon 6 sheath, the bobbins looked almost identical, the warehouse didn't segregate by linear density, and bobbins got mixed at yarn loading. The systemic cause was that the supplier delivered two lots of different specs (one a 20D lot returned by another customer), and the delivery note showed the specs, but the warehouse clerk merged them into stock as "same supplier, same sheath spec" without checking the core yarn.
3. **Grade the 8 dyed tonnes into three levels**: QA and the customer's fabric inspector did roll-by-roll light box inspection. Grade A, no barring, about 4.2 tonnes (52%), with recovery 87–91%, was released; it happened to come from machines on pure 30D. Grade B, slight barring, about 2.2 tonnes (28%), with spacing > 15 cm and a visual rating of 4.0, was redirected to dark layering tops and athletic tanks, confirmed acceptable as finished garments by the customer's color office and settled at a discounted price. Grade C, severe barring, about 1.6 tonnes (20%), with spacing < 5 cm and recovery 68–73%, had stretch and dye uptake differences caused by the yarn structure that re-dyeing couldn't remove, so it was scrapped for fiber recovery.
4. **Protect the remaining 17 tonnes**: the remaining yarn was spot-checked cone by cone for linear density, and once confirmed as pure 30D with no 20D mixed in, it was knit, dyed and finished on the normal schedule. Neither the 1.6 scrapped tonnes nor the 2.2 tonnes of grade B redirected to dark styles could go back into the original order, so about 3.8 tonnes were knit as replacement, with the supplier rushing pure 30D covered yarn.
5. **Change the process**: the yarn warehouse is now segregated and physically separated by core linear density and lot number; at receiving, the core yarn spec on the delivery note and bobbin labels is checked, and mismatches are rejected; 5 cones per covered yarn lot are sampled to verify core linear density, with deviations > ±5% rejected; each circular knitting machine uses yarn from only one lot, and when switching lots 2 m of sample fabric is knit first and checked in the light box for barring before continuing; and the supplier must add core linear density to bobbin labels and use different colored end caps for different specs."

### Result
"New lots of pure 30D yarn ran 5 dye lots, about 7.5 tonnes, with no visible barring under D65 and CWF, and ΔE CMC(2:1) ≤ 0.35 between any two points on the same roll. Recovery after 10 wash-dry cycles was 89–92%, averaging 91%; area shrinkage was 3.2–3.8%, averaging 3.5%, both meeting customer requirements. The cost was about $88,300 in losses (actual cost): about $20,800 for 1.6 scrapped tonnes, about $14,300 in salvage loss on 2.2 downgraded tonnes, and about $53,200 for 3.8 tonnes of replacement knitting. The knitting mill bore the scrap and replacement costs, and under the contract the downgrade loss was split 60% mill, 40% brand, so in total about $82,580 for the mill and about $5,720 for the brand. Replacement knitting, dyeing and finishing took about 3 weeks, and cutting some conforming fabric early absorbed part of the buffer, so total delivery slipped about 2 weeks. On the system side, we published a Stretch Yarn Warehouse Management and Machine Loading Verification SOP and added it to knitting mill audit scoring; new fabric qualification now includes a 'simulated mixed-yarn barring check'."

## 4. Follow-up questions and answer points

### 1. "Barring is a color problem. Why not re-dye the grade C fabric darker and use it?"
- The barring comes from differences in stretch and dye uptake caused by different core linear densities. It's a yarn structure problem, not a surface color problem.
- Grade C had barring spaced < 5 cm, very dense, and neither cutting nor re-dyeing could remove it; recovery was also only 68–73%, so it was scrapped for recovery.

### 2. "Why wasn't it caught at the greige stage?"
- The greige fabric is white, and differences in loop density only show up after dyeing, once they affect dye uptake.
- So prevention stops it before and at machine loading: incoming spot checks of core linear density, and 2 m of sample fabric checked in the light box when switching lots; in new fabric development, 1 m each is knit with the same sheath yarn over cores of different linear densities as a control, to see how sensitive the fabric is to core yarn differences.

### 3. "Grade B also had barring. Why downgrade it instead of scrapping it?"
- Grade B barring was spaced > 15 cm with a visual rating of 4.0, much lighter than grade C.
- Grade B recovery was 78–83%, also below the original order's 85% requirement, so it wasn't used for the original order. Redirecting it was the brand's choice, made knowing that, to reduce scrap. The brand took it at a discounted price and bore that stretch risk itself, which is why it shared 40% of the downgrade loss. The case doesn't record whether the redirected styles had their own recovery requirement, so don't add one yourself.
- In dark styles the barring contrast drops, and layering tops and tanks have small cut pieces, so marker layouts can avoid the most visible areas.
- Whether it's acceptable wasn't QA's call alone: the customer's color office confirmed it on finished garments, and it was settled at the discounted price.

### 4. "What gave you confidence to keep producing the remaining 17 tonnes?"
- Not inference: the remaining yarn was spot-checked cone by cone for linear density, and it was scheduled only after confirming pure 30D with no 20D mixed in.
- Also, grade A in the first 8 tonnes happened to come from pure 30D machines with recovery of 87–91%, which fits the judgment that pure lots were fine; the new lots' verified recovery averaging 91% supports it too.

### 5. "Was the yarn supplier or the knitting mill responsible? How was the loss split?"
- The supplier's delivery note showed the specs, and the mixing happened in the knitting mill's warehouse, which merged them as "same supplier, same sheath spec" without checking the core yarn, so the mill bore scrap and replacement costs.
- Under the contract, the downgrade loss was split 60% mill, 40% brand: the brand chose to redirect grade B fabric to its own dark styles and took part of the salvage risk. In total about $82,580 for the mill and about $5,720 for the brand.
- The supplier also improved: core linear density added to bobbin labels and different colored end caps for different specs, lowering the chance of mix-ups downstream.

### 6. "How exactly does the incoming spot check work?"
- 5 cones per covered yarn lot, with core linear density verified by a linear density meter or the gravimetric method (weighing 100 m of yarn).
- Deviations > ±5% are rejected and the supplier is notified.

### 7. "When the yarn spec changed, did the content label need to change?"
- The fiber content label reads "78% Nylon / 22% Spandex" under 16 CFR 303, which is the legal labeling requirement.
- The core yarn spec doesn't affect the label, but it's recorded to support internal traceability.

## 5. Common mistakes

- **Calling customer requirements regulations**: recovery ≥ 85%, area shrinkage ≤ 5% and no visible barring are all customer requirements; the only legal one is the 16 CFR 303 fiber content label.
- **Treating the barring as a dyeing problem**: the root cause is stretch and dye uptake differences from 20D and 30D cores mixed in the weft, which more dyeing and finishing can't remove.
- **Blaming only the warehouse clerk**: the direct cause was nearly identical bobbins and a warehouse not segregated by linear density; the systemic cause was receiving that checked only the sheath spec, not the core yarn.
- **Mixing up the grading numbers**: grade A about 4.2 tonnes released, grade B about 2.2 tonnes downgraded and redirected, grade C about 1.6 tonnes scrapped; the about 3.8 tonnes of replacement knitting is the 1.6 scrapped tonnes plus the 2.2 tonnes of redirected grade B, not the scrap quantity.
- **Talking only about results, not the cost**: about $88,300 in losses, who bore it, and delivery about 2 weeks late. Bring all of these up yourself.

## 6. Debrief: if I did it again

- Receiving should have checked the core yarn spec, not just the supplier and sheath spec; yarns of different specs that look the same can't be told apart by eye.
- The supplier sending a 20D lot returned by another customer was itself a risk signal, and it should have been labeled and stored separately on receipt.
- If new fabric development had done the "simulated mixed-yarn barring check" first, we'd have known early that this fabric is very sensitive to core yarn differences and made core yarn lot control a priority.
