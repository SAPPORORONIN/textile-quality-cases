## 1. Background and problem

A waterproof mattress protector (lyocell knit fabric laminated to a TPU waterproof film) from a US DTC home textile brand drew persistent complaints about **noise (crinkly / noisy)** on its e-commerce channel. The feedback was strongly worded, and the noise directly affected sleep quality:

- "Very noisy, it crinkles every time I turn over, reminds me of a diaper"
- "Rustles all night, woke me up several times"
- "Crinkles like a plastic sheet, completely unacceptable"
- "Far too loud, and it slides around too"
- "Returned it after the first night, the noise was too much"

Noise was the number-one complaint in this product's low-score reviews, and consumers often returned it after 1–2 nights. The product's waterproofing was in spec, but the noise badly hurt sleep comfort.

**Noise complaint rate**: 3.1% (noise/rustling-related negative reviews / total reviews in the same period), high for the waterproof mattress protector category.

---

## 2. Root cause analysis

### 2.1 Complaint text Pareto

| Complaint keyword | Count | Share |
| :--- | :---: | :---: |
| crinkly/crinkle | 28 | 42% |
| noisy/loud | 19 | 29% |
| plastic-like | 12 | 18% |
| diaper | 7 | 11% |

### 2.2 Root cause analysis

The protector from before the improvement was taken apart and the noise sources checked layer by layer:

**TPU film layer**:
- Measured film thickness was 0.025 mm (25 microns); quiet products in the industry usually use 0.015–0.018 mm
- The film's Shore hardness was high (Shore A 88), producing a distinct sound when flexed
- The TPU film surface was smooth, with a high coefficient of friction against the fabric layer

**Lamination process**:
- Film and knit fabric were laminated with dot-pattern hot-melt adhesive, and the adhesive dots were hard
- The back of the film (the side against the mattress) had no sound-damping treatment and was left exposed

**Pretreatment**:
- There was no mechanical softening (such as crushing or tumbling) after lamination, so the film kept its stiff as-supplied state

| Root cause | Area | Contribution (estimated) |
| :--- | :--- | :---: |
| TPU film too thick and too hard | Raw material | 40% |
| No brushed backing on the film to damp sound | Product design | 35% |
| No mechanical softening after lamination | Process | 25% |

This table is the estimate from the teardown stage. The DOE results are in the Check part of section 3: the brushed backing had the largest main effect (45%) and film thickness came second (30%), a different order from this table; the DOE result takes precedence.

---

## 3. Improvement actions (PDCA)

### Plan

1. **Thin the TPU film**: from 0.025 mm to 0.018 mm, using a lower-hardness formulation (Shore A 82)
2. **Add a sound-damping back layer**: laminate a thin brushed knit layer to the back of the TPU film (30 g/m² polyester short pile) to stop direct friction between the film and the mattress surface
3. **Add mechanical softening**: after lamination and setting, add a mechanical tumbling/crushing step to break up the film's stiff structure
4. **Verify waterproofing does not degrade**: after thinning, the film must pass the AATCC 127 hydrostatic pressure test (customer specification: plain area, before laundering, ≥ 3000 mm) to confirm waterproofing is not affected

### Do

- Agree a new 0.018 mm / Shore A 82 film spec with the TPU film supplier and evaluate samples
- Have the laminator sample the brushed backing option and test its damping effect
- Use DOE to optimize the combination of three variables (film thickness, back lamination, softening intensity)

### DOE design

| Factor | Level 1 | Level 2 |
| :--- | :--- | :--- |
| Film thickness | 0.020 mm | 0.018 mm |
| Back lamination | None | 30 g/m² polyester short pile |
| Mechanical softening | None | Yes (tumbling 3 minutes) |

Both film thickness levels used the new film formula (Shore A 82); the original film (0.025 mm / Shore A 88, no back lamination, no softening) was not in the DOE, and the before-improvement values below were measured on the original product separately.

Responses: noise level in decibels (simulated turning-over scenario), hydrostatic pressure (AATCC 127)

### Check

DOE results:
- The best combination was 0.018 mm film + brushed backing + mechanical softening
- The best combination measured 39 dB (close to the 35 dB of bedding with no film); the product before improvement measured 58 dB separately and was not part of the DOE design
- Hydrostatic pressure (plain area, before laundering) fell from 8500 mm before improvement to 6200 mm, still far above the 3000 mm customer specification
- The brushed backing contributed most to damping (45% of main effects), followed by film thickness (30%, covering only the 0.020 → 0.018 mm range at the same hardness) and mechanical softening (25%)

### Act

- The new film spec (0.018 mm / Shore A 82) is written into the purchase specification
- The brushed backing becomes standard and is written into the product BOM
- The mechanical softening step is written into the production SOP
- Every bulk lot gets double verification: a noise spot check (decibels in the simulated turning-over scenario) and a hydrostatic pressure test

---

## 4. Verified results

Over a 12-week comparable observation (12 weeks after the improved product launched vs the same 12 weeks before):

| Metric | Before | After | Target |
| :--- | :---: | :---: | :---: |
| Noise complaint rate | **3.1%** | **0.6%** | 1.0% |
| Noise level (simulated turning over) | 58 dB | 39 dB | ≤ 42 dB |
| Hydrostatic pressure mm (AATCC 127, plain area, before laundering) | 8,500 | 6,200 | ≥ 3,000 |

**Notes**:
- The three improvements were optimized together through DOE, so the noise reduction is a combined effect. DOE analysis shows the brushed backing contributed most to damping
- Thinning the film lowered hydrostatic pressure from 8500 mm to 6200 mm, but this is still far above the 3000 mm customer specification (plain area, before laundering; AATCC 127 is only a test method and sets no limit), leaving ample waterproofing margin
- Cost: the brushed backing and mechanical softening step raised FOB by about $1.50–2.00 per piece (about 8–10%); noise complaints dropped sharply, and the case does not quantify the matching return benefit
**Compliance note**: The TPU film thickness change (0.025 mm → 0.018 mm) is a change in product construction. Like HT-005, this pad has no filling layer, and we found no specific CPSC interpretation of whether it falls within the mattress pad definition in 16 CFR 1632.1. Following the HT-005 precedent and common industry practice, we treat it as covered: the new construction is retested for cigarette smoldering ignition as a prototype and the GCC updated. The improved lot has completed prototype testing under 16 CFR 1632.4/1632.5 (glass fiberboard substrate, 18 cigarettes per test surface, 9 bare and 9 between two sheets); char length from the nearest point of every cigarette was ≤ 0.5 in (requirement ≤ 2 in), a pass.

---

## 5. Standardization

1. TPU film incoming inspection adds thickness and hardness tests; any deviation from spec is rejected
2. Brushed backing quality is included in finished goods inspection (peel strength test)
3. Every bulk lot gets both a noise spot check and a hydrostatic pressure test; failing either one blocks release
4. Monitor noise keywords in consumer reviews monthly, with alert thresholds
5. The product page adds a "quiet waterproof layer" selling point to manage consumer expectations

---

## 6. STAR talking points

> **Interviewer question**: "How do you improve a product's comfort while keeping its function?"

- **Situation**: "Our waterproof mattress protector had a noise complaint rate of 3.1%, the number-one problem in low-score reviews. Consumers said 'it crinkles when you turn over, like lying on a diaper', and many returned it after the first night. Waterproofing was in spec, but the noise seriously disturbed sleep."
- **Task**: "I needed to cut the noise substantially while making sure waterproofing did not degrade: the film is the core of the waterproofing, but also the source of the noise."
- **Action**:
  1. Broke down the noise sources: TPU film too thick and too hard, no damping layer on the back of the film, and no softening after lamination;
  2. Used DOE to optimize the combination of three variables: thinning the film to 0.018 mm, adding a brushed knit backing layer, and adding a mechanical softening step;
  3. Monitored hydrostatic pressure throughout to keep waterproofing above the 3000 mm customer specification.
- **Result**: "After 12 weeks, the noise complaint rate fell from 3.1% to 0.6%, and noise from 58 dB to 39 dB. Hydrostatic pressure fell from 8500 to 6200 mm but stayed far above the 3000 mm customer requirement. The biggest insight was that a thin brushed backing layer had the strongest damping effect, 45% of main effects in the DOE; the brushed backing and softening step raised FOB by about $1.50–2.00 per piece (about 8–10%)."
