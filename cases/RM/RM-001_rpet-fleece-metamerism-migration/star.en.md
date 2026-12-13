---
case: "RM-001"
version: "1.0.2"
updatedAt: "2026-12-12"
---
# STAR Script: RM-001 Recycled polyester fleece: metamerism and thermal migration of disperse dyes

> Practice script. This is a sample case, and "I" in the script means the QA lead in the case. Use it to practice structure and follow-up answers, not to tell as your own experience ([GOV-08](doc:GOV-08)). Every number comes from [this case](case:RM-001).

## 1. Questions this answers

| What the interviewer might ask | What they're testing | What to emphasize |
| :--- | :--- | :--- |
| "How do you catch fabric risks before cutting, to avoid large garment losses?" | Prevention, release gates | Caught as soon as the first 8 dye lots came off, with the other 138 tonnes of greige not yet dyed |
| "Tell me about handling several quality problems at once. How did you find each root cause?" | Root cause analysis, dyeing and finishing mechanisms | Metamerism, thermal migration and pilling each have their own mechanism and were analyzed separately |
| "How did you disposition nonconforming fabric that had already been produced?" | Disposition decisions, rework verification | After stripping, residual color was measured first to split the lots, and redyed lots were retested lot by lot, not just for color |

## 2. 30-second version

"This was 150 tonnes of rPET polar fleece for about 270,000 fleece jackets. When the first 8 dye lots, 12 tonnes, came off the line, the color difference under D65 was only 0.6, but under store CWF and warm home lighting it turned reddish brown, with MI 2.85 against a customer requirement of ≤ 0.5, and wet crocking fell from grade 3.5 to 1.5 after heat-setting. I first stopped dyeing of the other 138 tonnes of greige, then found the root causes separately by mechanism: the experience-based recipe's spectral curve didn't match the standard, and high-temperature heat-setting plus softener caused thermal migration. We switched to spectral color matching with three-illuminant assessment, lowered heat-setting to 160 °C, changed to a low-migration softener and added a second reduction clearing. The verification lots brought MI down to 0.28 and wet crocking to grade 4.0. The cost was about $69,600 for stripping and redyeing, re-shearing and replacement knitting, borne by the dye house, and cutting started about 2 weeks later than planned."

## 3. 2-minute version

### Situation
"The fabric was 100% GRS-certified recycled polyester (rPET) polar fleece, 280 GSM, in deep olive green and deep charcoal. Bulk was 150 tonnes, for about 270,000 fleece jackets, with garment value about $5,250,000 (FOB). After the first 8 dye lots, about 1.5 tonnes each, 12 tonnes in total, came off dyeing and finishing, first-lot release testing found several failures, all judged against customer requirements: ΔE CMC(2:1) under D65 was 0.6, a pass, but MI (D65 → A) was 2.85 against a requirement of ≤ 0.5; wet crocking was grade 3.5 out of the dye machine but fell to 1.5 after heat-setting, against ≥ 3.0; AATCC 61 2A staining on nylon and polyester adjacent fabrics was grade 2.0, against ≥ 3.5; and pilling after 3 launderings was grade 2.5, against ≥ 3.5. At that point the other 138 tonnes of greige hadn't been dyed."

### Task
"I was responsible for Material QA and had to pin down the root causes and confirm a new process before the 138 tonnes of greige were dyed, while deciding what to do with the 12 tonnes already dyed."

### Action
1. **Stop first**: dyeing of the 138 tonnes of greige was paused until the new recipe was confirmed.
2. **Root cause of metamerism**: the dye-house master had matched the olive green by experience with three dyes, 'yellow + red + black', and the reflectance curve was clearly higher than the standard's in the 600–700 nm range. Under D65 the tristimulus values were close, but under illuminant A and CWF, which have more red, it shifted reddish brown. The system cause was that lab dips were only assessed under D65, and MI was never checked under the customer's secondary illuminants. The correction was spectrophotometric matching to the spectral curve, with the recipe locked in the lab dip approval, and lab dips must be assessed under D65, CWF and A with MI calculated.
3. **Root cause of thermal migration**: at 170–175 °C heat-setting, disperse dye diffuses from inside the fiber to the surface, softener and surfactant hold the migrated dye on the surface as loose dye, and only one reduction clearing had been done. We changed to two reduction clearings, a low-thermal-migration softener, and heat-setting lowered to 160 ± 3 °C with somewhat longer dwell. Because the heat-set temperature changed, post-wash dimensions were retested at the same time, giving −3.5% / −2.0%, within the customer specification of ±5%.
4. **Adjust parameters for pilling**: we reduced brushing card-wire pressure and passes and optimized shearing height, improving pilling to grade 3.5. At the same time we rechecked weight at 278 g/m² and thickness at 3.1 mm (quality sample 3.2 mm, tolerance ±10%), and the customer's color office confirmed the hand against the quality sample. rPET yarn is assigned to dye lots by yarn lot, and different yarn lots aren't mixed in one dye lot.
5. **Disposition of the 12 tonnes already dyed**: the 8 lots were stripped one by one and residual color measured first. 6 lots had even residual color and were redyed with the new recipe; 2 lots (3 tonnes) had an uneven ground shade, so they were dyed over to black and sent to the brand's other black styles as pocketing and lining. The redyed 9 tonnes were retested lot by lot, and color and fastness passed, but pilling was only grade 2.5–3.0, because the free surface fibers from heavy brushing with the original parameters are irreversible damage. A re-shearing trial on 1 lot first raised pilling to grade 3.5, then weight, burst, dimensions and hand were rechecked, and the other 5 lots were processed with the same parameters and released after passing lot-by-lot retests. The 3 tonnes sent elsewhere were replaced by knitting leftover yarn from the same rPET yarn lot, carrying over the GRS transaction certificate from the same yarn lot.
6. **Verify and standardize**: after 3 consecutive lots on the new recipe, 4.5 tonnes in total, passed third-party testing, QA issued the release green card, and the 138 tonnes were dyed and finished in lots with first-article release on every dye lot. SOP-MAT-055 was issued, making multi-illuminant assessment, reduction clearing end point, heat-set temperature and softener type controlled items; fabric release added a quick post-heat-set wet crocking spot check and an MI calculation."

### Result
"The verification lots had ΔE ≤ 0.45 under D65, CWF and A, and MI fell from 2.85 to 0.28; wet crocking went from grade 1.5 to 4.0; staining was grade 4.0–4.5 on nylon adjacent and 4.0 on polyester adjacent; and pilling after 3 launderings was grade 3.5. The 138 tonnes were produced with the new recipe, and no dyed fabric was scrapped. The cost: stripping, redyeing and dyeing over about $54,000, re-shearing and retesting 9 tonnes about $6,000, and replacement greige for 3 tonnes about $9,600, a total of about $69,600, borne by the dye house. Confirming the new recipe took 9 days, cutting started about 2 weeks later than planned, and after the garment factory adjusted its schedule, overall delivery wasn't affected. The re-sheared 9 tonnes dropped to 267–272 g/m² in weight, still within the 266–294 g/m² specification but close to the lower limit."

## 4. Follow-up questions and answer points

### 1. "The color difference under D65 was only 0.6. Why was it still a fail?"
- The customer has two requirements: ΔE ≤ 0.8 under the primary illuminant, and MI ≤ 0.5 as well. Looking only at D65 meets only the first.
- Metamerism means two samples have differently shaped spectral reflectance curves, and their tristimulus values happen to match under only one light source. Reflectance is a property of the sample; what changes is how the light source weights each wavelength.
- In this case the curves differ in the 600–700 nm long-wavelength range, so it only showed under illuminant A and CWF, which have more red, with ΔE up to 2.8.

### 2. "Recycled polyester varies a lot by lot. Was the raw material the cause of the metamerism?"
- No. Different lots of recycled chip differ in intrinsic viscosity, crystallinity and base color, which affects dye uptake and lot-to-lot shade, so yarn has to be assigned to dye lots by yarn lot.
- But this metamerism was caused by the recipe's spectral curve not matching the standard, which had been dyed with a different set of dyes. Keep the two apart when you tell it.

### 3. "Why was wet crocking grade 3.5 out of the dye machine and only dropped to 1.5 after heat-setting?"
- Disperse dyes are nonionic and hydrophobic, and at 170–175 °C heat-setting, chain mobility in polyester's amorphous regions increases and dye diffuses to the fiber surface.
- The softener and surfactant applied before heat-setting dissolve disperse dyes and hold the migrated dye on the surface as loose dye; only one reduction clearing had been done, so unfixed dye wasn't fully removed.
- It also shows that testing only wet crocking out of the dye machine at release isn't enough, which is why a post-heat-set wet crocking spot check was added later.

### 4. "Color passed after stripping and redyeing. Why retest so many items lot by lot?"
- Stripping and redyeing can change the color but not physical damage: this fabric had already been heavily brushed and sheared with the original parameters, and the free surface fibers can't be removed.
- Reduction stripping, redyeing at 130 °C and a second heat-set can also cause slight alkaline weight reduction of the fine-denier rPET and crush the pile.
- The retest results bear this out: MI 0.31–0.42 and wet crocking grade 3.5–4.0 passed, but pilling was only grade 2.5–3.0, showing the free fibers from heavy brushing were still there. Only after re-shearing brought pilling to grade 3.5, burst strength at 92% of new fabric met the customer requirement, and post-wash dimensions were −3.8% / −2.2%, within ±5%, was it released.

### 5. "The 3 tonnes dyed black went to other styles. Doesn't that leave this order short of fabric?"
- Short about 3 tonnes, about 5,450 garments at 0.55 kg each.
- The fabric mill knitted 3 tonnes of greige from leftover yarn of the same rPET yarn lot, in about 1 week, during new recipe sampling and confirmation, and it was dyed and finished with the new recipe together with the 138 tonnes, so the order quantity was unchanged.
- Using the same yarn lot means the GRS transaction certificate still matches, supporting the recycled content claim.

### 6. "Who bore the loss? How big was the delivery impact?"
- Stripping, redyeing and dyeing over, re-shearing and retesting, and replacement greige came to about $69,600 in total, borne by the dye house.
- Sampling and confirming the new recipe took 9 days, and cutting started about 2 weeks later than planned; the garment factory adjusted its schedule, and overall delivery wasn't affected.

### 7. "MI 0.28. Can you say the color has no problem now?"
- I don't put it that way. For MI, both multi-illuminant visual records and instrument data are kept, and a single number isn't used to claim 'no color difference'.
- Bulk wasn't opened up after one verification either: the 138 tonnes were dyed and finished in lots, with first-article release on every dye lot.

## 5. Common mistakes

- **Calling customer requirements regulations**: MI ≤ 0.5, wet crocking ≥ grade 3.0, and staining and pilling ≥ 3.5 are all customer requirements. What relates to regulation is the recycled content claim (FTC Green Guides), supported by GRS transaction certificates mapped one to one to yarn lots, which is a separate matter from colorfastness.
- **Calling the rPET raw material the cause of the metamerism**: raw material lots affect dye uptake and lot-to-lot shade; this metamerism was caused by the recipe's spectral curve not matching the standard.
- **Describing stripping and redyeing as "good as new"**: after redyeing, color and fastness passed but pilling still failed, needing re-shearing before release, and weight dropped close to the lower limit.
- **Turning "no fabric scrapped" into "no loss"**: 3 tonnes were dyed black and sent to other styles, and this order was made up with replacement knitting; rework and replacement knitting came to about $69,600.
- **Talking only about results, not the cost**: about $69,600 borne by the dye house and cutting delayed about 2 weeks. Bring both up yourself.

## 6. Debrief: if I did it again

- Lab dips being assessed only under D65 was the system cause of this problem. The customer had already specified secondary illuminants and MI, and assessing under three illuminants at lab dip stage would have caught the recipe problem before bulk dyeing.
- Release only looked at wet crocking out of the dye machine and missed heat-setting's effect on fastness. A post-heat-set spot check should have been a release item from the start.
- The first-lot release result only came after all of the first 8 lots were off the line, so 12 tonnes had already been dyed. My inference is that not releasing later lots until the first-lot result is in would have reduced the exposure; the case doesn't record whether that rule was adopted, and what it adopted was first-article release on every dye lot.
