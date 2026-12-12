## 1. Background

- **Fabric**: 78% nylon / 22% spandex weft-knit (circular-knit) stretch fabric, 200 GSM, for women's yoga pants and athletic compression leggings
- **Customer**: An American activewear/athleisure brand
- **Parties Involved**: Material QA (lead), fabric sourcing, knitting mill, covered yarn supplier
- **Risk Scope**: 25 metric tons of bulk fabric, corresponding to approximately 90,000 garments (approximately 0.28 kg per piece including cutting waste), garment value approximately $2,250,000 (FOB approximately $25/piece)
- **Interception Process**: After the first 8 metric tons of fabric were dyed and finished, visual inspection found visible barring on nearly half of the fabric (about 48% once graded roll by roll) — alternating light and dark stripes appearing along the weft direction at intervals of approximately 3–20 cm. Under D65 light box assessment, the color difference in barred areas was rated at approximately 3.5–4.0 (visual grading). Additionally, the wale-direction stretch recovery rate in barred areas (50% elongation, after 10 wash-dry cycles) was only **72%**, compared to 89% in non-barred areas (customer requirement: >= **85%**). Regarding dimensional stability, the mixed-yarn areas showed an area shrinkage of **8.2%** after 1 wash-dry cycle (customer requirement: <= **5%**).

---

## 2. 8D Process

```mermaid
flowchart TD
    D1[D1: Assemble yarn-knitting-dyeing team] --> D2[D2: Quantify: recovery 72% / area shrinkage 8.2% / barring 3.5–4.0]
    D2 --> D3[D3: Stop mixed-yarn lot knitting + fabric grading]
    D3 --> D4[D4: Root cause: 20D/30D weft mixing + warehouse co-storage]
    D4 --> D5[D5: Yarn lot isolation + incoming yarn linear density testing]
    D5 --> D6[D6: New lot fabric verification]
    D6 --> D7[D7: Yarn warehouse management SOP and change control]
```

### D2: Data

| Item | Method | Customer Requirement | Mixed-Yarn Area Result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Stretch recovery rate | Wale direction, 50% elongation, after 10 wash-dry cycles | >= 85% | **72%** | S = 8 |
| Area shrinkage | AATCC 135 Procedure (1)(V)(Aiii), 1 wash-dry cycle | <= 5% | **8.2%** | S = 7 |
| Barring color difference | ASTM D2244 + AATCC EP6 instrument-assisted | No visible barring | Visual rating **3.5–4.0** | S = 8 |

### D3: Containment and Disposition

1. **Stop**: The knitting mill suspended all circular knitting machines using yarn from the affected lot, pending yarn lot verification.
2. **Grading of 8 metric tons of dyed fabric**: QA and the customer's fabric inspector conducted roll-by-roll light box inspection, grading by barring severity into three levels:
   - **Grade A (no barring)**: Approximately 4.2 metric tons (52%), stretch recovery 87–91%, area shrinkage 3.2–3.8%, passed and released. This portion happened to come from machines knitting with pure 30D yarn.
   - **Grade B (slight barring, spacing > 15 cm, visual rating 4.0)**: Approximately 2.2 metric tons (28%), stretch recovery 78–83%, barred areas had slightly lighter dye uptake but overall acceptability depended on cutting layout. Barring falling on the side of the leg or waistband area was visually inconspicuous in finished garments. Redirected for use in the brand's dark-color (black, dark navy) layering and athletic tank styles — dark dyeing reduces barring contrast, and these styles have smaller cut pieces, allowing marker layouts to avoid the most prominent barring areas. Finished garments were confirmed acceptable by the customer's color office, settled at a discounted price. Its stretch recovery of 78–83% was also below the original order's ≥ 85% requirement, so it could not be used for the original order; the redirect was the brand's own choice, made knowing this, to reduce scrap. The brand took the fabric at a discounted price and bore this elasticity risk itself, which is why it shares 40% of the downgrade loss (see loss and responsibility). The case does not record whether the redirected styles had their own stretch recovery requirement.
   - **Grade C (severe barring, spacing < 5 cm, visual rating 3.5)**: Approximately 1.6 metric tons (20%), dense barring with stretch recovery 68–73%, neither cutting nor re-dyeing could eliminate the issue: the elastic and dye uptake differences between areas with different spandex yarn linear density are inherent to the yarn structure, not a surface color issue. Scrapped for fiber recovery.
3. **Unfinished greige fabric**: The remaining 17 metric tons of yarn were verified cone by cone via linear density spot checks, confirming pure 30D lots (no 20D contamination), and scheduled for normal knitting and dyeing.
4. **Replacement knitting**: Neither the 1.6 metric tons scrapped nor the 2.2 metric tons of Grade B redirected to dark-color styles could be used for the original order, so approximately 3.8 metric tons of replacement fabric were needed. The yarn supplier expedited a shipment of pure 30D-lot covered yarn; replacement knitting and dyeing took approximately 3 weeks.
5. **Losses**:
   - 1.6 metric tons of scrapped fabric: approximately $20,800 (yarn + knitting + dyeing costs at approximately $13/kg);
   - 2.2 metric tons of downgraded fabric: salvage value loss approximately $14,300 (50% of the fabric cost of approximately $13/kg);
   - 3.8 metric tons of replacement knitting: approximately $53,200 (approximately $14/kg, including expedited yarn);
   - Total: approximately **$88,300**. The knitting mill bore scrap and replacement costs (warehouse management error caused the yarn mixing); per contract, the mill bore 60% of the downgrade loss and the brand 40% (the brand chose to redirect Grade B fabric to its own dark-color styles and took part of the salvage risk). In total the mill bore approximately $82,580 and the brand approximately $5,720.
6. **Delivery**: Replacement knitting and dyeing took approximately 3 weeks; total delivery delay was approximately 2 weeks (partial conforming fabric was cut ahead of schedule, absorbing some buffer).

### D4: Root Cause Analysis

#### 1. Why did barring occur?

- **Mechanism**: In weft-knit stretch fabric, each course is knitted from the covered yarn of a single feeder, so its elasticity is controlled by that one spandex filament. When covered yarns of different linear densities (20D vs. 30D) alternate, the 20D areas have lower elasticity, looser loops, and less dye uptake (lighter color), while the 30D areas have higher elasticity, tighter loops, and more dye uptake (darker color), creating alternating light and dark stripes along the weft direction. This difference is not obvious in greige fabric (white) but becomes visible after dyeing because loop density affects dye uptake rate.
- **Direct cause**: The 20D and 30D nylon/spandex covered yarn lots had identical outer nylon sheath specifications (40D/34F semi-dull nylon 6), making the bobbins nearly identical in appearance (color and thickness virtually indistinguishable by eye). The knitting mill warehouse did not segregate by spandex linear density, and mixed bobbins were pulled during yarn loading.
- **Systemic cause**: The yarn supplier delivered two lots of different specifications (one being a 20D lot returned by another customer, the other being the 30D lot for this order). The delivery note indicated the specifications, but the warehouse clerk merged them into inventory under "same supplier, same sheath yarn specification" without verifying core yarn linear density.

#### 2. Why did stretch recovery and shrinkage fail?

- The elastic recovery force of 20D spandex is lower than 30D; the average elasticity in mixed-weft areas fell between the two, reducing overall recovery. After 10 wash-dry cycles, the weaker elastic zones experienced faster spandex fatigue, and recovery dropped from 82% pre-wash to **72%**.
- The uneven elasticity also caused internal stress imbalance in the fabric, resulting in post-wash area shrinkage of **8.2%**, exceeding the customer's 5% requirement.

### D5: Corrective Actions

1. **Yarn warehouse**: Segregated and labeled by core yarn linear density and lot number; different specifications physically isolated; warehouse clerks verify delivery notes against bobbin labels for core yarn specification at receiving — discrepancies are rejected.
2. **Incoming inspection**: 5 cones sampled per lot, core yarn linear density verified by linear density meter (or gravimetric method measuring weight of 100 m yarn length); lots with deviation > +/-5% are rejected and the supplier is notified.
3. **Knitting**: Each circular knitting machine uses only yarn from a single lot; when switching lots, 2 m of sample fabric is knitted first and light box inspected for barring before continuing.
4. **Yarn supplier**: Required to add core yarn linear density to bobbin labels (not just sheath yarn specification), and to use different colored bobbin end caps for different specifications.

### D6: Verification

- New lots of pure 30D yarn were knitted and dyed across 5 dye lots (approximately 7.5 metric tons); light box inspection under D65 and CWF showed no visible barring.
- Instrumental color measurement: Delta-E CMC(2:1) between any two points within the same roll <= 0.35.
- Wale-direction 50% elongation recovery (after 10 wash-dry cycles): **89–92%** (mean **91%**, customer requirement >= 85%).
- AATCC 135 Procedure (1)(V)(Aiii) area shrinkage after 1 wash-dry cycle: **3.2–3.8%** (mean **3.5%**, customer requirement <= 5%).

### D7: Standardization

1. Published "Stretch Yarn Warehouse Management and Machine Loading Verification SOP," incorporated as a scored item in knitting mill supplier audits.
2. Fabric qualification testing now includes a "simulated mixed-yarn barring check" — for new fabric development, 1 m each is knitted using the same sheath yarn with different core yarn linear densities as a control, to assess the fabric's sensitivity to core yarn lot variation.
3. Fiber content labels per 16 CFR 303 read "78% Nylon / 22% Spandex"; yarn specifications do not affect the label but support internal traceability.

---

## 3. Interview STAR Script

> **Interviewer question**: "What incoming raw material non-conformance issues have you encountered?"

- **Situation**: "25 metric tons of stretch knitted fabric — after the first 8 metric tons were dyed, nearly half showed visible barring, with stretch recovery in mixed-yarn areas at only 72% and area shrinkage at 8.2%."
- **Task**: "I was responsible for Material QA: identifying the cause of barring, dispositioning the dyed fabric, and ensuring the remaining 17 metric tons would not have the same problem."
- **Action**:
  1. Traced the issue to the knitting mill warehouse mixing 20D and 30D covered yarn lots — the nylon sheath was identical and visually indistinguishable; the warehouse clerk merged them by sheath specification without checking core yarn linear density; the difference in linear density caused elasticity and dye uptake variation, manifesting as barring;
  2. Graded the 8 metric tons into three levels: 4.2 metric tons barring-free and released, 2.2 metric tons redirected to dark-color layering styles at a discounted price, 1.6 metric tons scrapped, with 3.8 metric tons replacement fabric knitted;
  3. Established procedures for yarn segregation by core linear density, incoming linear density spot checks, and sample fabric light box inspection when switching lots on the machine.
- **Result**: "New lot recovery rate restored to 91%, area shrinkage to 3.5%. The cost was approximately $88,300 in scrap, downgrade, and replacement losses, plus approximately 2 weeks of delivery delay."
