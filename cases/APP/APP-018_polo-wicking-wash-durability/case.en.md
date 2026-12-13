## 1. Background and problem

- **Product**: Men's quick-dry polo shirt, 100% polyester pique mesh knit, 150 GSM, hangtag claim "moisture-wicking".
- **Customer**: Private-label activewear brand of a large US retail chain. Ordered in 6 drops over the year, about 180,000 pcs in total.
- **Source of the requirement**: Functional claims must be supported by testing. This is a **customer specification**, not a legal limit: AATCC 79 drop absorbency time (average of 5 drops per specimen, observation cut-off 60 s), ≤ 5 s before washing and still ≤ 5 s after 10 home launderings per AATCC 135 (normal cycle, cold water, tumble dry low).
- **Problem**: From the second quarter the customer sent each fabric lot to a third-party lab. Of 24 consecutive fabric lots only 4 passed after 10 washes (3–5 s); before washing all lots were at 2–3 s, while the other 20 failing lots measured 12–41 s after 10 washes, mean **33 s** (mean of all 24 lots 28 s). There was no return incident, but every failing lot had to be dealt with: 12 lots not yet cut were rewashed to strip the softener and re-treated with hydrophilic agent by exhaust in the dyeing machine, then used after passing a retest; 8 lots already cut were released on concession with the customer's written consent, the garments' "moisture-wicking" hangtag was removed and the product page made no such claim. Garment release was delayed by about 6 days on average. Reworking the 12 fabric lots cost about $3,600, borne by the dyehouse (process changed without notice); retesting the 20 lots cost about $2,000 and re-tagging the 8 lots about $480, both borne by the brand, about $6,080 in total.

## Disposition

1. **12 fabric lots not yet cut (rework)**: Rewashed to strip the softener and re-treated with hydrophilic agent by exhaust in the dyeing machine, then used after passing a retest.
2. **8 lots already cut into garments (released as downgraded)**: Released on concession with the customer's written consent; the garments' "moisture-wicking" hangtag was removed and the product page made no such claim.
3. **Loss of about $6,080**: Rework of 12 fabric lots $3,600 (borne by the dyehouse), retesting of 20 lots $2,000 and re-tagging of 8 lots $480 (borne by the brand). Garment release was delayed by about 6 days on average.

## 2. Stratification and root cause

1. **Process trace**: Comparing the dyeing and finishing records of passing and failing lots revealed two changes, neither notified to the brand:
   - The hydrophilic finish (polyester-polyether block copolymer type) used to be exhausted in the 130 °C high-temperature dye bath; to shorten the dyeing cycle the dyehouse switched to padding it on the stenter after dyeing, curing at 150 °C;
   - During a hand-feel review the buyer asked for a "softer" hand, and the dyehouse added an amino-functional silicone softener to the pad bath. The 4 passing lots had already been loaded into the dye machines before the process change took effect and were finished with the old process.
2. **Mechanism**:
   - The polyester segments of a polyester-polyether hydrophilic agent co-crystallize with the PET fiber during high-temperature dyeing and anchor on the fiber surface; this step is what gives wash durability. Low-temperature padding only deposits it on the surface, and it is gradually removed in laundering.
   - Amino silicone orients on the fiber surface with its hydrophobic methyl groups facing outward, lowering surface energy. When freshly finished the hydrophilic agent masks this effect; once the hydrophilic agent washes off, the hydrophobicity shows and absorbency time increases with the number of washes.
3. **Verification (2 × 2 comparison)**: One greige lot was split into 4 parts and finished in the combinations below, 3 specimens per cell, tested by the method in section 1:

   | Hydrophilic agent application | Softener | Before washing | After 10 washes |
   | :--- | :--- | :---: | :---: |
   | Exhaust in dye bath | Hydrophilic-modified silicone | 2 s | 3 s |
   | Padded on stenter (150 °C) | Hydrophilic-modified silicone | 2 s | 9 s |
   | Exhaust in dye bath | Amino silicone | 3 s | 16 s |
   | Padded on stenter (150 °C) | Amino silicone | 3 s | 27 s |

   The last row matches bulk conditions; its 27 s points the same way as, and is slightly below, the 33 s mean of the 20 failing lots (a single greige lot and few specimens). Both factors contribute and their combination is worst. With only 3 specimens per cell, the trial shows direction and approximate magnitude only.
4. **System cause**: The finishing process card did not lock chemical names, dosages or application method; a hand-feel change did not trigger a functional retest; the customer tested only at lot release, so the problem surfaced only after garments were made.

## 3. Improvement actions

1. The hydrophilic agent went back to exhaust application in the dye bath, written into the process card;
2. The softener changed to a hydrophilic-modified (polyether-modified) silicone, dosage set against both hand feel and absorbency;
3. The process card locks chemical names, dosages and application method; any change requires a 10-wash absorbency test first and notification to the brand;
4. The dyehouse tests absorbency before washing on every dye lot; every fabric lot goes to a third-party lab for absorbency after 10 washes, and cutting starts only after it passes.

**Side effects and cost**: Exhaust application adds about 20 minutes per dye lot; the hydrophilic-modified silicone feels slightly drier than amino silicone. In an internal 5-person sensory assessment 3 people could tell the difference; the buyer accepted it after review (subjective assessment with a small sample, used only to support the decision).

## 4. Verification

- Over 24 consecutive fabric lots after the change (about 4 months), the lot average absorbency time after 10 washes was **3.5 s**, and 23 of 24 lots were ≤ 5 s.
- The 1 failing lot measured 6 s and was traced to a wrong setting on the softener dosing pump, above the process card; the lot was rewashed to remove excess softener, re-treated with hydrophilic agent, retested at 4 s and released.
- Garment release returned to the normal testing cycle without concessions. The same dyehouse, greige specification and lab were used before and after, so the periods are comparable.

## 5. Standardization

1. For fabrics with functional claims (moisture-wicking, water-repellent, antimicrobial, etc.), the chemicals and application methods that affect the function are critical parameters on the process card; any change must be notified to the brand and the wash durability of the function retested;
2. A hand-feel change must be accompanied by a retest of functional properties, not only a hand-feel review;
3. Absorbency after washing is summarized quarterly by fabric lot; when the trend worsens, check process-card compliance first, then chemical batches.

## 6. STAR

- **Situation**: A quick-dry polo of about 180,000 pcs a year; only 4 of 24 consecutive fabric lots passed absorbency after 10 washes, and the 20 failing lots averaged 33 s against a customer requirement of ≤ 5 s.
- **Task**: Find why absorbency deteriorated after washing and get fabric-lot release back to normal.
- **Action**: Traced the finishing records to two unnotified process changes and confirmed both with a 2 × 2 comparison; restored exhaust application, switched to a hydrophilic-modified silicone, and locked chemicals and application method into the process card.
- **Result**: After the change 23 of 24 lots passed, lot average 3.5 s. The cost was about 20 extra minutes per dye lot, a slightly drier hand, and an average delay of about 6 days in garment release for the earlier failing lots, 8 of which were released on concession with the functional claim removed. The loss was about $6,080 (actual cost), of which $3,600 for rework was borne by the dye house.
