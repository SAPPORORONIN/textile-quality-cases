## 1. Background

- **Product**: waterproof down jacket, built as "waterproof shell + visibly quilted down inner shell"
  - **Shell**: 20D nylon 6 ripstop + PU microporous membrane, 2.5-layer laminate, fabric hydrostatic pressure 10,000 mm; fluorine-free DWR on the face; structural seams (shoulders, side seams, armholes) hot-air taped with 13 mm tape
  - **Inner shell**: 20D down-proof nylon, sewn-through quilting; fill 90/10 white goose down, 800 FP, RDS certified
- **Customer**: a US outdoor brand
- **Parties**: Technical QA (lead), PDD, fabric team (membrane and DWR), down supplier, garment factory
- **Order**: 40,000 pcs, FOB $85, goods value $3,400,000
- **Problem** (inline testing in week 2 of bulk production):
  1. **Down leakage**: the finished inner shell released **48 fibers** in the tumbler down-proofness test (customer requires ≤ 10), concentrated at the armholes and quilting corners;
  2. **Seam hydrostatic pressure**: taped shoulder and back seams of the shell measured only **1,800 mm** initially (customer requires seams ≥ 7,000 mm initially and ≥ 5,000 mm after 5 launderings); the tape lifted after 3 washes.

---

## 2. 8D process

```mermaid
flowchart TD
    D1[D1: Outdoor technical apparel team] --> D2[D2: Quantify: 48 fibers / seam hydrostatic 1,800 mm]
    D2 --> D3[D3: Line stop + disposition of WIP by category]
    D3 --> D4[D4: Root cause analysis]
    D4 --> D4A[Mechanism 1: high-speed sewing overheats needles and melts holes open]
    D4 --> D4B[Mechanism 2: DWR/softener residue on the membrane + taping parameter drift]
    D4A --> D5[D5: Slower speed, finer needles + finer thread + clean membrane + tape-compatibility DOE]
    D4B --> D5
    D5 --> D6[D6: Verification: ≤ 6 fibers / seams 9,000 mm, ≥ 7,500 mm after 5 washes]
    D6 --> D7[D7: Standardization: down-proofing and seam-taping control standard]
```

### D2: Data

| Item | Method | Customer requirement | Result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Finished-product down-proofness | IDFB tumbler method (customer-specified edition, revolutions and counting rule) | ≤ 10 fibers | **48 fibers** | S = 8 |
| Inner-shell fabric down-proofness | Same, fabric specimen (no stitching) | ≤ 10 fibers | 4 fibers | Pass (shows the problem is at the stitching) |
| Seam hydrostatic pressure (initial) | AATCC 127, seam specimens prepared per customer | ≥ 7,000 mm | **1,800 mm** | S = 8 |
| Seam hydrostatic pressure (after 5 launderings) | Same, customer laundering program | ≥ 5,000 mm | Tape lifted after 3 washes; could not be tested | S = 8 |
| Down cleanliness/odor | IDFB turbidity, odor (customer limits) | Turbidity ≥ 500 mm, odor ≤ 2 | Turbidity > 500 mm, odor 1 | Pass |

### D3: Containment and Disposition of WIP
1. Inner-shell quilting and shell seam taping stopped; completed WIP was sorted:
   - **12,000 seam-taped shells**: peeling off the tape damages the PU membrane, so they cannot be re-taped. Lot sampling showed hydrostatic pressure failing throughout; **scrapped** (fabric cost split between the fabric mill and the garment factory by root cause, see D8).
   - **9,000 down-filled inner shells**: opened on dedicated recovery equipment and the down recovered by vacuum; recovered down was retested by recovery lot for fill power, cluster content and cleanliness: lots ≥ 800 FP (about 70%) were reused in new inner shells for this style; lots at 780–795 FP cannot support an 800 FP claim and were moved to the brand's other products labeled 750 FP.
   - **Unprocessed fabric and down**: kept for use once the new process was verified.
2. **Replacement shell fabric**: the 12,000 shells need about 27,000 m of 2.5-layer laminate, and the factory had only about 3% surplus. The mill had a lot of the same 20D ripstop, dyed but not yet laminated (about 30,000 m reserved for the brand's next-season replenishment). In the week of the scrap decision it was laminated and DWR-treated with the revised process (no softener after lamination, DWR applied to the face only), arriving at the factory in about 4 weeks and released roll by roll after a membrane dyne test; the mill put new greige into production for the brand's replenishment, without affecting this order. Order quantity was unchanged.
3. **Timeline**: about 3 weeks after the line stop, root-cause verification and the taping DOE were complete, and production resumed with retested, passing fabric in stock; replacement fabric arrived in week 5, and those 12,000 pcs were sewn in the last lot. The customer accepted a 5-week extension overall (the last lot left the factory about 5 weeks later than planned); the first 8,000 pcs were made from passing fabric in stock, partly air-freighted, and floor-set at the start of the season as planned, with the rest arriving in lots.

### D4: Root Cause Analysis

#### 1. Why does down leak at the stitching?
- **Verification**: on the same inner-shell fabric, 20 specimens each were sewn at 2,800 rpm and 4,000 rpm. Under the microscope the 4,000 rpm needle holes had melted, enlarged edges and released 41 fibers; the 2,800 rpm holes had intact edges and released 9. Thermocouple needle temperature: about 190 °C at 4,000 rpm, about 120 °C at 2,800 rpm.
- **Mechanism**: 20D nylon 6 melts at about 220 °C. In high-speed sewing, friction between needle and fabric heats the needle, softening and melting the fibers around the hole, so after the needle withdraws the hole cannot close and is permanently enlarged; a 65/9 needle with a fairly coarse needle thread also enlarged the holes.
- **System cause**: the process sheet set no limit on machine speed or needle temperature, and the factory raised speed to 4,000 rpm to boost output.

#### 2. Why do the taped seams leak and delaminate after washing?
- **Verification**: dyne pen and contact angle tests on the shell membrane showed surface tension varying between 30 and 38 mN/m within the same roll; where surface tension was low, peel strength was only 30% of normal. FTIR detected silicone softener residue on the membrane.
- **Mechanism**: the mill added softener after lamination to improve hand, and some DWR migrated from the face to the membrane side. (Fluorine-free DWR has higher surface energy than fluorinated DWR but still reduces adhesive wetting.) The hot-melt adhesive could not wet the membrane properly, producing a "false bond": low initial hydrostatic pressure and lifting after washing.
- **Equipment**: the hot-air temperature of the taping machine fluctuated by ±25 °C, and operators did not slow down at curves, so the adhesive did not reach the tape supplier's recommended activation temperature at the nip.

### D5: Corrective actions
1. **Inner-shell sewing**: speed reduced to 2,800 rpm; 60/8 fine needles with needle cooling air; needle thread changed to Tex 18 fine core-spun polyester; SPI 12. Thread itself cannot "seal" needle holes, so the result is verified by finished-product down-proofness testing.
2. **Membrane management**: the mill dropped the post-lamination softener, applies DWR only to the face with controlled penetration, and tests the membrane dyne level on every roll; rolls below 36 mN/m may not be used for taping (threshold set by the peel DOE). About 35% of the rolls in stock (120 rolls) were below the threshold and went back to the mill for rewashing: two washes at 60 °C with a nonionic surfactant on a continuous open-width washer, thorough rinsing, and low-tension drying (≤ 120 °C). Silicone softener bonds fairly firmly to the membrane and ordinary washing may not remove it, while aggressive washing can damage the face DWR and lamination bond, so each rewashed roll was retested on three items: membrane dyne ≥ 36 mN/m, face AATCC 22 spray rating at the customer grade, and lamination peel strength meeting the customer requirement. 104 rolls passed all three and were used; 16 rolls stayed below the dyne threshold or lost DWR, were no longer used for taped shells, and were returned to the mill at a discount. The mill bore the rewashing and retest costs.
3. **Tape-compatibility DOE**: with the membrane and tape suppliers, a trial of 3 tapes × hot-air temperature × roller pressure × speed, with peel strength and seam hydrostatic pressure as responses. Final window: hot-air nozzle setpoint 600 °C (a machine setpoint, corresponding to an adhesive temperature of about 165 °C at the nip), roller pressure 0.4 MPa, speed 4 m/min; the machine slows automatically at curves.
4. **Equipment**: the hot-air heater's temperature control module was replaced, cutting fluctuation to ±5 °C; first article every shift tested for peel and hydrostatic pressure.

### D6: Verification
- The first 3 production lots on the new process (about 4,000 pcs each):
  - Finished-product down-proofness **3–6 fibers**;
  - Seam hydrostatic pressure initially **9,000–10,000 mm** (no higher than the fabric's own 10,000 mm), and **≥ 7,500 mm** after 5 launderings with the customer program (requirement ≥ 5,000 mm); peel strength met the customer requirement, with fabric failure rather than adhesive-interface failure.
- Every 2 hours a process test strip (not a finished garment) from each taping machine is peel-tested; finished goods go to a third-party lab per the customer's sampling plan, and all passed.
- After one winter on the market, verified returns for all quality reasons (including warranty returns) were **1.0%** of units sold, of which down-leakage and water-leakage returns were 0.6%.

### D7: Standardization
1. Issued the "Down-Proofing and Seam-Taping Control Standard for Technical Down Jackets": speed limit, needle size, thread size, membrane dyne level and taping window are controlled parameters.
2. The fabric specification adds "no softener or DWR migration on the membrane", with dyne testing at incoming inspection.
3. Two failure modes added to the PFMEA: "needle holes melted open by high-speed sewing" and "false bonding from membrane contamination".

### D8: Loss
- 12,000 shells scrapped (fabric and labor) about $210,000; down recovery and retesting about $45,000; for the 9,000 opened inner shells, the quilted down-proof fabric and sewing labor could not be reused, about $81,000 (fabric about $6/pc, labor about $3/pc); about 30% of recovered down (about 540 kg) moved from 800 FP to 750 FP products, at a purchase price difference of about $20/kg, about $10,800; delay and partial air freight about $60,000; a total of about $406,800 (actual cost).
- Shell losses: 60% borne by the fabric mill (membrane contamination) and 40% by the garment factory (taping parameters); delay and partial air freight, mostly incurred to remake the shells, were split in the same proportion (fabric mill 60% / garment factory 40%); inner-shell rework, inner-shell fabric and labor, and the down downgrade price difference borne by the garment factory (the root cause of leakage was speed and needle temperature).

---

## 3. Interview STAR Talking Points

- **Situation**: "In week two of bulk production, inline testing on a 20D waterproof down jacket showed 48 fibers of down leakage from the inner shell, and the taped shell seams held only 1,800 mm of hydrostatic pressure and lifted after 3 washes. The order was 40,000 pcs."
- **Task**: "As technical QA, I had to find the root causes, decide what to do with the WIP, and restart production within a delay the customer could accept."
- **Action**: "Comparison tests showed the leakage came from needle holes melted open by high-speed sewing: at 4,000 rpm the needle reached about 190 °C, close to the melting point of nylon 6. For the taping problem, dyne and FTIR tests found softener residue on the membrane. For the WIP, 12,000 taped shells could not be repaired and were scrapped; 9,000 inner shells were opened and the down recovered and reused after passing retests. Then we slowed the machines, switched to finer needles and thread, and ran a compatibility DOE with the fabric mill and tape supplier to lock the taping window."
- **Result**: "Down leakage fell to 3–6 fibers, and seam hydrostatic pressure reached 9,000–10,000 mm initially and ≥ 7,500 mm after 5 washes. The loss was about $406,800, shared by root cause: the fabric mill bore 60% and the garment factory 40% of the shell loss and the delay and air freight, and the garment factory bore the inner shell rework and the down downgrade price difference; after one winter on the market, quality returns (including warranty) were 1.0% of units sold, with down- and water-leakage returns at 0.6%."
