---
case: "HT-016"
version: "1.1.3"
updatedAt: "2026-12-12"
---
# STAR Script: HT-016 Mattress protector with a noisy waterproof layer: softer TPU film and an improved lamination process

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:HT-016).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you improve a product's comfort while keeping its function?" | Trading off function and experience | Watched hydrostatic pressure while cutting noise, and accepted a smaller waterproofing margin while holding the customer specification |
| "Tell me about a quality problem you found and solved from consumer reviews." | Post-launch data analysis, closing the CI loop | Review keyword Pareto → teardown to locate it → DOE → 12-week comparison → monthly keyword monitoring |
| "The product construction changed. How did you confirm it didn't create compliance risk?" | Change management, compliance awareness | Thinning the TPU film is a construction change; we found no CPSC interpretation of whether a pad with no filling counts as a 1632 mattress pad, so following the HT-005 precedent we treated it as covered, reran the smoldering prototype test and updated the GCC |

## 2. 30-second version

"After launch, our waterproof mattress protector had a noise complaint rate of 3.1%, the number-one problem in low-score reviews, and many people returned it after a night or two. A teardown found three sources: the TPU film was too thick and too hard, the back of the film had no damping layer, and there was no softening after lamination. I used DOE to optimize the three factors and settled on a 0.018 mm / Shore A 82 film, a 30 g/m² polyester short pile laminated to the back, and mechanical tumbling. In a 12-week comparison, the noise complaint rate fell to 0.6%, and simulated turning-over noise went from 58 dB to 39 dB. The cost was hydrostatic pressure dropping from 8,500 to 6,200 mm, still above the 3,000 mm customer specification (plain area, before laundering); FOB up about $1.50–2.00 per piece (about 8–10%); and since the construction changed, and we found no specific CPSC interpretation of whether a pad with no filling falls under 16 CFR 1632, we treated it as covered, reran the smoldering prototype test and updated the GCC."

## 3. 2-minute version

### Situation
"The product was a waterproof mattress protector, knit fabric laminated to a TPU waterproof film, sold on US e-commerce platforms. The waterproofing itself was in spec, but reviews kept complaining about noise: 'it crinkles every time I turn over, reminds me of a diaper', 'returned it after the first night'. Calculated as noise-related negative reviews divided by total reviews in the same period, the noise complaint rate was 3.1%. In the keyword Pareto, crinkly was 28 mentions at 42%, noisy 19 at 29%, plastic-like 12 at 18%, and diaper 7 at 11%."

### Task
"I had to get the noise complaint rate below 1.0% and simulated turning-over noise below 42 dB, without degrading waterproofing: the film is both the core of the waterproofing and the source of the noise, and hydrostatic pressure had to hold the 3,000 mm customer specification."

### Action
1. **Teardown to locate the source**: I took the pre-improvement protector apart layer by layer. The TPU film measured 0.025 mm, while quiet products in the industry, as recorded in the case, usually use 0.015–0.018 mm. Its hardness was Shore A 88, making a distinct sound when flexed, and the smooth film surface had a high coefficient of friction against the fabric. Lamination used dot-pattern hot-melt adhesive with hard adhesive dots. The back of the film, the side against the mattress, had no damping treatment at all, and there was no mechanical softening like crushing or tumbling after lamination.
2. **Set the improvement direction**: thin the film to 0.018 mm with a Shore A 82 formulation; laminate a thin brushed knit layer of 30 g/m² polyester short pile to the back of the film to stop direct friction between the film and the mattress surface; and add a mechanical tumbling/crushing step after lamination and setting.
3. **DOE optimization**: three factors at two levels each: film thickness 0.020 mm / 0.018 mm, back lamination none / yes, mechanical softening none / tumbling 3 minutes. Two responses: noise in decibels in a simulated turning-over scenario, and AATCC 127 hydrostatic pressure. Looking at noise and waterproofing together avoided optimizing only one side.
4. **Recheck compliance**: changing film thickness from 0.025 mm to 0.018 mm is a change in product construction. This pad has no filling layer, and we found no specific CPSC interpretation of whether it falls within the 16 CFR 1632 mattress pad definition. Following this library's [HT-005](case:HT-005) precedent, we treated it as covered, reran the cigarette smoldering prototype test on the new construction, and updated the GCC.
5. **Lock it in**: the new film spec went into the purchase specification, the brushed backing into the BOM, and mechanical softening into the SOP. Incoming inspection added film thickness and hardness tests, rejecting anything off spec. Finished goods inspection added peel strength for the brushed backing. Every bulk lot gets both a noise spot check and a hydrostatic pressure test, and failing either blocks release. Noise keywords in reviews are monitored monthly with alert thresholds.

### Result
"The best DOE combination was 0.018 mm film + brushed backing + mechanical softening. Noise went from 58 dB to 39 dB, close to the roughly 35 dB of bedding with no film, meeting the ≤ 42 dB target. Comparing 12 weeks after the improved product launched against the same 12 weeks before, the noise complaint rate fell from 3.1% to 0.6%, below the 1.0% target. In the smoldering prototype test, with 18 cigarettes per test surface, char length from the nearest point of every cigarette was ≤ 0.5 in (requirement ≤ 2 in), a pass. There were three costs. First, a smaller waterproofing margin: hydrostatic pressure (plain area, before laundering) fell from 8,500 to 6,200 mm, still above the 3,000 mm customer specification. Second, cost: the back lamination and softening step raised FOB by about $1.50–2.00 per piece, about 8–10%, and the case doesn't quantify the matching return benefit. Third, the retesting and GCC update work that came with the construction change."

## 4. Follow-up questions and answer points

### 1. "How did you know which layer the noise mainly came from? How much did each of the three factors contribute?"
- The teardown stage could only give a qualitative judgment, and the case gives estimated contributions: film thickness and hardness 40%, no damping layer on the back 35%, no mechanical softening 25%.
- Only after the DOE was there a test basis: the brushed backing's main effect was 45%, film thickness 30%, mechanical softening 25%. In other words, the teardown suggested the film itself was the first factor, but the DOE showed the back damping layer was the biggest contributor.

### 2. "Thinning the film cost a lot of hydrostatic pressure. How did you decide that was acceptable?"
- Hydrostatic pressure (plain area, before laundering) fell from 8,500 to 6,200 mm, still above the 3,000 mm customer specification, with ample margin.
- Noise and hydrostatic pressure were two responses looked at together in the DOE, not noise first and then going back to test waterproofing.
- After going to bulk, every lot is tested for hydrostatic pressure, and failing either test blocks release.

### 3. "How is the 3.1% noise complaint rate calculated? Is it a return rate?"
- It isn't a return rate. The definition is noise/rustling-related negative reviews divided by total reviews in the same period.
- The case mentions that consumers often returned it after a night or two, but it doesn't give a return rate number, so I don't report one.
- The before-and-after comparison uses a 12-week comparable period: 12 weeks after the improved product launched against the same 12 weeks before.

### 4. "Is 3,000 mm a regulatory requirement?"
- It isn't a regulatory limit. AATCC 127 is the hydrostatic pressure test method, and 3,000 mm is the customer specification, under the conditions of plain area, before laundering.
- The regulation this case treats as covered is 16 CFR 1632 (we found no specific CPSC interpretation of whether a pad with no filling falls within the definition): the film thickness change is a change in product construction, so the new construction has to be retested for cigarette smoldering as a prototype and the GCC updated.
- 42 dB and 1.0% are internal project targets, not regulatory requirements either.

### 5. "Adding a brushed layer and a process step. Who carries the cost?"
- FOB up about $1.50–2.00 per piece, about 8–10%.
- The case doesn't quantify the matching return benefit, so in an interview I don't say the cost was offset or covered, and I won't calculate a return figure myself.

### 6. "Why was the low film thickness level in the DOE 0.020 mm and not the original 0.025 mm?"
- The two DOE levels recorded in the case are 0.020 mm and 0.018 mm. The original 0.025 mm wasn't in the DOE, and 58 dB is data from the pre-improvement product.
- So when you talk about the DOE, the film thickness effect is the effect over 0.020 → 0.018 mm, not 'the effect of thinning from 0.025 mm'.

### 7. "How do you prevent it from coming back?"
- Incoming: film thickness or hardness off spec is rejected.
- Process and finished goods: mechanical softening is in the SOP, the brushed backing is checked for peel strength, and every lot gets a noise spot check plus a hydrostatic pressure test.
- Market: noise keywords in reviews are monitored monthly with alert thresholds, and the product page added a 'quiet waterproof layer' explanation to manage consumer expectations.

## 5. Common mistakes

- **Mixing the two sets of contributions**: 40% / 35% / 25% are teardown-stage estimates, and 45% / 30% / 25% are DOE main effects. When giving the DOE conclusion, say the brushed backing contributed most, not film thickness.
- **Saying the cost was "under $1"**: the case says FOB rose about $1.50–2.00 per piece (about 8–10%), and it doesn't break out the back lamination's cost separately, so you can't say "under $1".
- **Calling 3,000 mm a regulatory limit**: it's a customer specification, and AATCC 127 is the test method; at the regulatory level, it's the 16 CFR 1632 smoldering test treated as covered.
- **Calling the noise complaint rate a return rate**: 3.1% and 0.6% are both review-based, and the case has no return rate data.
- **Leaving out the compliance recheck**: talking only about noise and hydrostatic pressure without rerunning the smoldering prototype test and updating the GCC after the film thickness change leaves out the construction change management piece.
- **Talking only about results, not the cost**: hydrostatic margin from 8,500 down to 6,200 mm and FOB up about $1.50–2.00 per piece. Bring both up yourself.

## 6. Debrief: if I did it again

- Noise is a core experience metric for this product, yet it only surfaced through reviews after launch. If simulated turning-over noise had been a release criterion in development, the problem could have been solved at sampling.
- Hydrostatic pressure was only reported for the plain area before laundering. After thinning the film, waterproofing after laundering and at the seams is also worth confirming, and when you tell it, don't present the before-laundering data as the whole picture.
- The case doesn't quantify the matching return benefit. If return counts and amounts had been tracked before and after at the time, data could show whether the cost investment was worth it.
- This case is compiled from public consumer review data and is still a draft awaiting audit, so don't present it as a fully reviewed conclusion when you tell it.
