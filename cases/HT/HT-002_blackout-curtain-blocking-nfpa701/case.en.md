## 1. Background

- **Product**: three-pass foam full-blackout jacquard curtains (white + black + white acrylic foam coatings)
- **Specification**: 100% polyester yarn-dyed jacquard 260 GSM + coating 120 GSM, about 380 g/m² in total
- **Order**: 80,000 panels, average FOB $30, goods value $2,400,000
  - **Hotel project, 30,000 panels**: the project specification requires passing NFPA 701 (a test report accepted by the authority having jurisdiction, AHJ, where the hotel is located);
  - **Retail, 50,000 panels**: retail home curtains have no federal flame-resistance requirement, and the retail version makes no flame-resistance claim.
- **Parties**: QA (project coordination), fabric team (coating and flame resistance), weaving and coating mill, Sourcing, third-party lab
- **Problem**: after the first 20,000 hotel-project panels reached the Port of Los Angeles, the customer's receiving inspection found:
  1. **Blocking**: the container interior reached 55–60 °C; on opening, the coated faces of adjacent panels were stuck together and the coating tore when pulled apart;
  2. **Delamination after washing**: after 3 washes with the customer's program, the foam layer blistered, powdered and flaked off, and blackout fell from 100% to 65%;
  3. **NFPA 701 failure**: in the Method 1 test, drips had a mean afterflame of **8.5 seconds** on the floor of the test chamber (requirement ≤ 2.0 seconds), and weight loss was 58% (requirement ≤ 40%).

> **Method selection**: this product has an acrylic foam coating and areal density ≤ 700 g/m², so NFPA 701 Method 1 applies; vinyl (PVC)-coated blackout linings, or lined curtains using such linings, require Method 2. The method choice was confirmed with the lab and the AHJ.

---

## 2. 8D process

```mermaid
graph TD
    D1[D1: Coating and flame-resistance team] --> D2[D2: Quantify: blocking / delamination after washing / drip afterflame 8.5 s]
    D2 --> D3[D3: Sort and return goods at port + factory line stop]
    D3 --> D4[D4: Root cause: under-crosslinked coating + burning drips from non-FR polyester]
    D4 --> D5[D5: Coating cure and topcoat + reweave in inherently FR polyester]
    D5 --> D6[D6: Retest packaged aging / laundering / NFPA 701 and after cleaning]
    D6 --> D7[D7: QCP for weathering and flame resistance of coated home textiles]
```

### D2: Data

| Item | Method | Requirement | First-lot result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Vertical flame | NFPA 701 Method 1 | Mean drip afterflame ≤ 2.0 s, mean weight loss ≤ 40% (project specification) | Afterflame **8.5 s**, weight loss **58%** | S = 10 (project acceptance) |
| Anti-blocking | Customer packaged-aging method: coated faces stacked face to face, 5 kg load, 70 °C / 48 h | No damage on separation, rating ≥ 4 | **Grade 1**, coating torn | S = 8 |
| Laundering durability | Customer laundering program, 5 cycles | No blistering, delamination or pinhole light leaks | Blistered and delaminated after 3 cycles, light transmission 35% | S = 8 |
| RSL / Prop 65 | Validated extraction + GC-MS | TCEP, TDCPP, DecaBDE, etc. per the customer RSL | Not detected | Pass |

### D3: Containment and Disposition
1. **20,000 panels at port**:
   - Cannot be used for the hotel project (the fabric itself is not flame resistant and cannot pass NFPA 701).
   - Lab trials showed that post-curing the coating (155 °C, 2 minutes) increased crosslinking, bringing anti-blocking to grade 4 with no delamination after 5 washes.
   - Disposition: returned to the factory (freight about $42,000); 2,600 panels damaged by blocking were sorted out and scrapped (any panel that had been pulled apart, or showed pressure marks or uneven gloss, went into this group); the other 17,400 were post-cured and, after passing retests, **moved to the retail version with no flame-resistance claim of any kind**, with hangtags and packaging changed accordingly.
   - **How finished panels were post-cured**: this style is a rod-pocket panel with no plastic hooks or grommets, so it cannot go on a continuous tenter curing range. For post-curing, packaging was removed and panels laid flat in a single layer through a mesh-belt hot-air oven (air at 155 °C, 2-minute dwell), with temperature-indicating paper on both sides and the middle of the belt each shift confirming a fabric temperature ≥ 150 °C; polyester sewing thread, woven labels and hangtag strings were first trialed on 20 panels, confirming no deformation or discoloration before the full run. Each 1,000 panels formed a retest lot, and 5 panels per lot were retested for anti-blocking (70 °C / 48 h, 5 kg load) and 5 launderings; every lot passed.
2. **Factory and stock** (status when the problem was found):
   - **Coating**: stopped immediately; no further production until the curing temperature was restored and verified.
   - **Coated fabric in stock**: 8 coating lots originally planned for the remaining 10,000 hotel panels, not yet cut, all produced after the temperature reduction, with anti-blocking of grade 1–2 by coating lot. The fabric is ordinary polyester and cannot be used for the hotel project; it was post-cured in rolls on a continuous curing range at 158 °C for ≥ 90 seconds and retested roll by roll, reaching anti-blocking grade 4–5 with no delamination after 5 washes, and was moved to retail fabric.
   - **Retail version**: 12,000 panels already sewn and packed, all with the 135 °C coating, not yet shipped. They were post-cured in the mesh-belt oven as above and shipped as the retail version after passing lot retests. The other 38,000 retail panels were not yet produced: 17,400 were covered by the goods moved from port to retail, and 20,600 were produced from the post-cured fabric in stock and with the new coating process.
   - **Already shipped**: when the problem was found, only the first 20,000 panels at port had shipped; no retail goods with the 135 °C coating shipped before post-curing.
3. **Project communication**: the hotel project agreed to install in two phases, with new-process curtains arriving 12 weeks before opening.

### D4: Root Cause Analysis

#### 1. Why blocking in ocean transit and delamination after washing?
- **Under-crosslinking**: the foam coating uses a self-crosslinking acrylic emulsion (N-methylolacrylamide type), which needs about 90 seconds at roughly 155–160 °C to crosslink fully; the coating mill lowered the curing temperature to 135 °C to run faster. Under-crosslinked coating has a tacky surface and poor water resistance.
- **Why blocking**: the base resin has a Tg of about −25 °C for a soft drape, which in itself is fine: at room temperature the coating is already rubbery. The real problem was the tacky surface from under-crosslinking; at 55–60 °C under stacking pressure in the container, polymer chains interdiffused across the touching coated faces and the panels stuck. **Anti-blocking comes from full crosslinking, a topcoat and anti-blocking additives, not from raising the base resin Tg alone**.
- **Why delamination after washing**: uncrosslinked hydrophilic components absorbed water and swelled during laundering, and with mechanical agitation the interfaces between coating and fabric and between coating layers failed.
- **Packaging**: panels were folded with coated faces together, with no separating film between them.

#### 2. Why did NFPA 701 fail?
- The jacquard used ordinary polyester, with only a small amount of additive ammonium polyphosphate (APP) mixed into the coating. Ordinary polyester shrinks and melts when heated, and the molten drips fall still burning and keep burning on the chamber floor.
- Additive APP has limited effect on polyester, and some grades dissolve easily in water and wash out, so it is not durable.
- **System cause**: at project start, the flame-resistance requirement was written only in the project contract and was never translated into the fabric specification; sampling tested only blackout and hand.

### D5: Corrective actions
1. **Coating**:
   - Curing temperature restored to 158 ± 3 °C with dwell ≥ 90 seconds, with speed and temperature written into the machine recipe;
   - The outermost white coat changed to a topcoat formula with a higher Tg (about +10 °C) plus an anti-blocking additive; the middle foam layer stays soft;
   - Packaging changed to separating film between coated faces, or roll packaging, to reduce the loaded area.
2. **Flame resistance (hotel version)**:
   - Both warp and weft of the jacquard changed to **inherently flame-resistant polyester** (copolymerized phosphorus-based FR monomer). Its mechanism: when burning, the molten polymer shrinks away from the flame and drips no longer keep burning; **drips still occur, but they self-extinguish**;
   - The coating changed to a halogen-free FR formula compatible with the inherently FR polyester, confirming that the coating does not reduce overall flame performance;
   - Re-sourcing FR yarn, yarn dyeing and jacquard weaving, coating and testing took about **10 weeks**.
3. **Retail version**: ordinary polyester + the new coating process, with no flame-resistance claim.

### D6: Verification
1. **Anti-blocking**: 70 °C / 48 h, 5 kg load, no damage on separation, **grade 5**.
2. **Laundering**: after 5 cycles of the customer program, no blistering or delamination, blackout **100%**.
3. **NFPA 701 Method 1** (ISO/IEC 17025 lab): mean drip afterflame **0 s** (drips self-extinguish), mean weight loss **18%**; it still passed after the cleaning procedure specified in NFPA 701, supporting the statement "remains flame resistant after cleaning". The report is a test report, not an NFPA "certification".
4. The 30,000 hotel panels were delivered with the new process and passed project acceptance; after the retail version launched, the verified return rate for all quality reasons was **0.8%**, of which coating-related returns were 0.5% (29,400 of the 50,000 retail panels were post-cured finished goods and the other 20,600 were made from post-cured fabric in stock with the new coating process; all 50,000 are included in the statistics).

### D7: Standardization
1. Issued the "Weathering and Flame-Resistance Control Standard for Functional Coated Home Textiles" (SOP-QA-HT-035): curing temperature and time are controlled parameters;
2. A packaged-aging anti-blocking test (70 °C / 48 h, 5 kg load) before shipment; cartons are packed only after a pass;
3. At the start of contract projects, project requirements such as NFPA 701 are translated into the fabric specification and test plan, with the first round of testing completed before Gate 2.

### D8: Loss
- Return shipping, post-curing (17,400 panels from port, 12,000 at the factory and fabric in stock), scrap and retesting about $160,000; re-weaving for the hotel project and delay compensation about $520,000; a total of about $680,000 (actual cost). Borne separately by responsibility: the $160,000 for return shipping, post-curing, scrap and retesting by the coating mill (it lowered the curing temperature without approval); the $520,000 for hotel re-weaving and delay compensation by the brand (the flame-resistance requirement was not written into the fabric specification at project start, and the coating mill used ordinary polyester per the specification).

---

## 3. Interview STAR Talking Points

> **Interviewer**: "Functional home textiles involve composite materials and project acceptance. How do you solve failures like these?"

- **Situation**: "A lot of full-blackout curtains for a hotel project arrived at port with the coated faces stuck together, and the coating delaminated after 3 washes; in NFPA 701 testing, drips had an afterflame of 8.5 seconds against a project requirement of ≤ 2 seconds."
- **Task**: "I had to dispose of the 20,000 panels at port, find the root causes, and deliver compliant product before the hotel opened."
- **Action**:
  1. On mechanism, the root cause of blocking and delamination was under-crosslinking because the coating mill lowered the curing temperature, not the resin Tg itself; the flame-resistance failure came from ordinary polyester, where additive flame retardants don't stop burning drips;
  2. On disposition, the goods at port could not be used for the hotel; they were returned, post-cured and moved to the retail channel with an explicit decision to make no flame-resistance claim;
  3. On correction, restored the curing window and added a topcoat and separating packaging; the hotel version was rewoven in inherently flame-resistant polyester and retested after cleaning.
- **Result**: "With the new process, drip afterflame was 0 seconds (the drips self-extinguish), weight loss 18% and anti-blocking grade 5; the hotel project was delivered in two phases before opening and passed acceptance. The loss of about $680,000 was split between the coating mill and us by responsibility. Since then, every contract project writes its flame-resistance requirements into the fabric specification at project start."
