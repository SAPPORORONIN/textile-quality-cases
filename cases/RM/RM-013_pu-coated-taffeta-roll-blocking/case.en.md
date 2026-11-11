## 1. Background and problem

- **Fabric**: 70D nylon taffeta with a one-side solvent-based (DMF system) two-component polyurethane (PU) coating (resin plus isocyanate crosslinker), used for rainwear and lightweight waterproof jackets, supplied in rolls to several garment factories.
- **Customer**: The nominated fabric supply chain of US outdoor and mass-market apparel brands.
- **Source of the requirements**: Customer fabric specification (not a legal requirement): blocking resistance by the customer roll-simulation method (5 cm × 5 cm specimens, coated face against back, 5 kg weight on top, about 20 kPa, 50 °C / 24 h, cooled at room temperature for 30 min after removal, then peeled slowly by hand at 180°), graded 1-5, where 5 means the layers fall apart with no marks, requirement ≥ 4; hydrostatic pressure per AATCC 127, ≥ 3,000 mm before washing.
- **Problem**: Over the last 3 months, two garment factories reported that on unrolling, the coated face stuck to the back of the adjacent layer, and once pulled apart the coating looked glossy or flaked; spreading slowed down and some cut panels were downgraded for appearance. Retesting 30 coating lots gave a median blocking grade of **2**, with only 11 lots ≥ 4; hydrostatic pressure passed on all lots.
- **Failing lots already shipped**: Of the 19 failing lots, the 7 lots in the mill's warehouse and the unopened or partly used rolls at the garment factories were post-cured at standard temperature and released or exchanged after each roll retested at ≥ 4; portions that had already blocked on unrolling and looked glossy or flaked cannot be restored by post-curing, so the garment factories removed them at spreading, and about 1,900 cut panels already cut with appearance defects were scrapped and recut. Under the supply agreement the mill compensated about $14,500 for fabric and recutting labor.

## 2. Stratification and root cause

1. **Stratifying by time**: Of the 30 lots, 7 of the 8 made before an oven overhaul were ≥ 4; of the 22 made after the overhaul, only 4 were ≥ 4.
2. **Oven temperature survey**: A temperature logger traveling with the fabric measured actual fabric temperature. The last oven zone was set to 150 °C, but the fabric reached only about 128 °C, about 22 °C low. After the overhaul the exhaust damper had been left fully open, drawing off a large share of hot air; the control system measures air temperature, not fabric temperature, so it showed normal.
3. **Crosslinker addition**: Operators added crosslinker by hand per drum of resin; a check of 12 drums found additions ranging from -30% to +15% of the recipe amount.
4. **Winding and storage**: The fabric was wound straight out of the oven at about 45 °C fabric temperature; the warehouse runs at about 38 °C in summer.
5. **Mechanism**: Two-component PU forms a crosslinked network through the reaction of isocyanate with the resin. With too low a cure temperature or too little crosslinker, crosslinking is incomplete and the coating surface retains low-molecular-weight, mobile chain segments, making it tacky; under winding pressure and warm storage, the coating stays in close contact with the back of the next layer for a long time, segments diffuse into that surface, and the layers block. The mechanism is the same as the curtain coating blocking in [HT-002](case:HT-002); what differs here is that the control system showed normal air temperature while actual fabric temperature was too low, and that hand-dosed crosslinker varied.
6. **Verification (split trial on one coating paste lot)**: On the pilot line, using one paste lot, 3 lengths were coated per cell and tested by the customer method:

   | Fabric temperature | Crosslinker | Blocking |
   | :--- | :--- | :---: |
   | 128 °C | Recipe amount | 2 |
   | 140 °C | Recipe amount | 3 |
   | 150 °C | 70% of recipe amount | 3 |
   | 150 °C | Recipe amount | 4.5 |

   Insufficient temperature is the main cause and short crosslinker a contributing factor. A further length cured at 150 °C with the recipe amount was wound and stored at 45 °C and at 30 °C for 1 week; both graded 4-4.5, showing that with full crosslinking, winding and warehouse temperature are not the main cause, but they aggravate blocking when crosslinking is incomplete.

## 3. Improvement actions

1. **Oven**: The exhaust damper opening was calibrated and locked, and added to the equipment checklist; because the coating is solvent-based, the calibrated opening also keeps the oven's online solvent monitor at ≤ 25% LEL and may not go below the minimum safe exhaust volume; fabric temperature in each zone is measured weekly with a traveling logger, and last-zone fabric temperature is tracked on a control chart (SPC), with the line stopped for checks outside 148-155 °C.
2. **Crosslinker**: Now dosed by a metering pump in proportion to resin flow, with a flow alarm; usage is reconciled every shift.
3. **Winding**: A cooling cylinder was added so fabric temperature is ≤ 35 °C before winding.
4. **Release**: Every coating lot is tested for blocking and released only at ≥ 4; failing lots are post-cured in the oven at standard temperature and retested.

**Side-effect retest**: With fuller crosslinking the coating is slightly firmer, which the hand-feel review accepted; hydrostatic pressure was above 3,000 mm both before and after, with no decline.

## 4. Verification

- Over 40 coating lots after the change (about 3 months): median blocking grade **4**, 37 lots ≥ 4 and 3 lots at 3.5. All 3 failing lots occurred on the day the metering pump's tubing was replaced; after post-curing they retested at 4 and were released.
- Last-zone fabric temperature control chart: every measurement over 12 weeks was within 148-155 °C.
- Neither garment factory reported blocking on unrolling in the 2 months after the change.
- Blocking is graded data, so only pass rate and grade distribution are reported; no Cpk is calculated.

## 5. Standardization

1. Restart acceptance after equipment maintenance now includes "measured fabric temperature";
2. The coating process card lists crosslinker ratio, last-zone fabric temperature and winding temperature as critical parameters;
3. Blocking is an outgoing lot test for coated fabrics.

## 6. STAR

- **Situation**: PU-coated taffeta was blocking on unrolling; 30 retested lots had a median grade of 2, and only 11 met the customer's grade 4.
- **Task**: Find the cause of blocking and get coating lots to pass consistently.
- **Action**: Stratified by before and after the oven overhaul, found with a traveling logger that last-zone fabric temperature was about 22 °C low, confirmed in a pilot-line split trial that low temperature was the main cause and short crosslinker a contributing factor; locked the damper, added a temperature control chart, switched crosslinker to a metering pump and added cooling before winding.
- **Result**: 37 of 40 lots reached grade 4 or better, median 4. The cost was post-curing the failing lots already shipped, scrapping and recutting about 1,900 panels with about $14,500 in compensation, a slightly firmer coating, plus the testing workload of weekly temperature surveys and a blocking test on every lot.
