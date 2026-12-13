## 1. Background

- **Fabric**: 20D nylon 6 filament high-density plain-weave taffeta, hot calendered on one side, water-repellent finish, no coating, used as shell and lining of adult down jackets (about 1.8 yd of shell and 0.7 yd of lining per jacket).
- **Customer**: A US outdoor brand. Down jacket program 30,000 pcs; fabric order 75,000 yd in 5 lots of 15,000 yd each, at $3.2/yd, value $240,000.
- **Source of the requirements**: Customer fabric specification (not a legal requirement):
  - Air permeability ≤ 1.0 cc/s/cm² (ASTM D737, pressure differential 125 Pa, test area 38 cm², 5 points per roll);
  - Downproofness: downproofness tumbling method of the IDFB Testing Regulations (part and edition as cited in the customer specification, to be verified), ≤ 10 fibers by the customer counting rule;
  - Water repellency: AATCC 22 spray rating ≥ 80 (before washing);
  - Tear strength (ASTM D1424) ≥ 1.0 lbf in both warp and weft.
  - Customer rule: each fabric lot may be cut only after the garment factory's lab has tested and released it.
- **Detection**: When lot 3 reached the garment factory, delivery was tight, and the factory cut shell panels for 4,200 jackets (7,560 yd of fabric) on the strength of the mill COA. 4 days later the lab results came out: lots 3 and 4 had lot mean air permeability of about **1.9** cc/s/cm², and downproofness was 28 fibers for lot 3 and 31 fibers for lot 4. Lots 1 and 2 were 0.6–0.7 cc/s/cm², with downproofness of 4–6 fibers. The panels had not yet been filled with down.

---

## 2. 8D process

### D2: Problem quantification

| Item | Method | Requirement | Lots 1 and 2 | Lots 3 and 4 |
| :--- | :--- | :--- | :---: | :---: |
| Air permeability | ASTM D737, 125 Pa | ≤ 1.0 cc/s/cm² | 0.6–0.7 | Lot mean about 1.9 (single rolls 1.6–2.3) |
| Downproofness | IDFB tumbling method, customer counting rule | ≤ 10 fibers | 4–6 fibers | 28 fibers (lot 3), 31 fibers (lot 4) |
| Tear strength (warp/weft) | ASTM D1424 | ≥ 1.0 lbf | 1.6/1.5 lbf | 1.6/1.5 lbf |

### D3: Containment and disposition
1. **Hold**: The 7,440 yd of lot 3 not yet cut and the 15,000 yd of lot 4 were quarantined; cutting of this fabric was suspended; lot 5 was held at the mill pending retest.
2. **Panels already cut (7,560 yd, enough for 4,200 pcs)**: Calendering must be done on full-width continuous fabric, so cut panels cannot be recalendered; adding a downproof inner liner inside the panels would change the product construction and weight, which the customer did not accept. The panels were scrapped, and the mill dyed and finished 7,560 yd from greige stock as replacement, taking about 3 weeks.
3. **The 22,440 yd not cut**: The fabric has no coating and can be recalendered. Recalendering was first trialed on 3 failing rolls (see D4 verification); once confirmed, all of it went back to the mill for recalendering, with every roll retested for air permeability and tear strength and released after passing.
4. **Lots 1 and 2 (30,000 yd)**: Produced before the thermocouple failed; every roll retested at 0.5–0.8 cc/s/cm² and released.
5. **Lot 5 (15,000 yd)**: Produced after the thermocouple was replaced; every roll retested at 0.5–0.7 cc/s/cm² and released. Lots 1, 2 and 5, 45,000 yd in total, were released.
6. **Delivery**: 4,200 pcs were about 4 weeks late; the customer agreed to split shipments, without switching to air freight.

### D4: Root cause analysis

#### 1. Mechanism
Hot calendering presses the fabric between a heated steel roll and a resilient roll. Nylon filaments soften with heat, yarn cross-sections are flattened and filaments spread, and the gaps between yarns shrink, so air permeability drops and down fibers find it harder to work out through the gaps. When the roll surface is cooler, the yarns deform less and spring back more, leaving larger gaps.

#### 2. Why the temperature was low
The calender steel roll is heated by thermal oil, and temperature control runs on a thermocouple at the thermal oil outlet. After the thermocouple sheath cracked it read high: the controller showed 185 °C while actual heating was insufficient. A contact thermometer measured the roll surface at **152 °C**. Equipment records show that lots 3 and 4 were both calendered between the thermocouple failure and its replacement.

#### 3. Verification
- **Stratification by production time**: Roll-by-roll air permeability matched to calendering time: rolls of lots 1 and 2, made before the thermocouple failed, were 0.5–0.8; rolls of lots 3 and 4, made during the failure, were 1.6–2.3; rolls of lot 5, made after replacement, were 0.5–0.7.
- **Recalendering trial**: 3 failing rolls were recalendered at a measured roll surface of 185 °C: air permeability 0.6, 0.7 and 0.6 cc/s/cm², downproofness 5 fibers; tear strength warp/weft fell from 1.6/1.5 lbf to 1.5/1.4 lbf, still above the requirement; luster slightly higher than the approved sample, within the customer's appearance standard; AATCC 22 spray rating was 90 both before and after recalendering.

#### 4. System cause
- The air permeability field on the mill COA carried type-test data from development, not lot-by-lot testing;
- Calender temperature was read only from the controller display, with no periodic measurement of the roll surface;
- The garment factory cut before lab release, against the customer rule.

### D5: Corrective actions
1. **Mill**: Air permeability tested roll by roll on every lot and entered in the COA; calender roll surface temperature measured with a contact thermometer every shift and recorded, with the machine stopped for checks if it differs from the display by more than 5 °C; thermocouples added to the periodic calibration plan.
2. **Garment factory**: No cutting before lab release; fabric is not issued until the release result is entered in the cutting room system.

### D6: Verification
- All 22,440 recalendered yards were retested roll by roll: lot mean air permeability **0.6** cc/s/cm², all ≤ 1.0; downproofness sampled at 4–7 fibers; tear strength all ≥ 1.0 lbf; spray rating sampled at 90 throughout.
- The 7,560 yd of replacement fabric and the fabric lots of later orders all measured 0.5–0.8 cc/s/cm².

### D7: Standardization
1. The downproof fabric specification lists calender roll surface temperature as a key parameter and requires lot-by-lot air permeability testing;
2. Fabric COAs must carry actual test data for the lot, with type-test data marked separately;
3. Cutting room release at the garment factory is linked in the system to lab results.

### D8: Loss and recovery
- Loss about **$34,201** (actual cost, fabric at purchase price): 7,560 yd of cut panels scrapped $24,192; cutting labor for 4,200 pcs $1,470; recalendering and roll-by-roll retesting of 22,440 yd $4,039; testing and tracing $2,600; transport both ways $1,900.
- Responsibility: The mill lost control of its equipment and did not test lot by lot for the COA, so it bears the panel scrap by supplying 7,560 yd of replacement fabric free of charge (greige from stock, dyed and finished), which is the $24,192 of fabric value in the ledger with no separate replacement cost, plus recalendering and transport; the garment factory broke the "no cutting before lab release" rule and bears cutting labor; testing and tracing are split equally.

---

## 3. Interview STAR

- **Situation**: "Lots 3 and 4 of the downproof fabric for a down jacket had air permeability of about 1.9 against a customer requirement of ≤ 1.0, and the garment factory had already cut panels for 4,200 pcs on the COA."
- **Task**: "I had to find the cause, decide what to do with the panels and the uncut fabric, and stabilize later fabric lots."
- **Action**:
  1. Stratifying by calendering time showed every failing roll was made while the thermocouple was faulty; the roll surface measured only 152 °C;
  2. After a recalendering trial on 3 rolls brought air permeability back to 0.6–0.7, all 22,440 uncut yards were recalendered and the cut panels scrapped;
  3. The mill now tests air permeability lot by lot and measures roll surface temperature every shift, and the garment factory's cutting room is linked to lab release.
- **Result**: "After recalendering the lot mean was 0.6, and since the panels had not been filled, no down was lost. The cost was about $34,201 in scrap, recalendering and transport, with 4,200 pcs about 4 weeks late; the mill bore most of it and the garment factory bore the cutting labor."
