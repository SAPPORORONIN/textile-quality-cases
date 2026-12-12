## 1. Background

- **Product**: Men's 100% polyester single jersey athletic T-shirt, 140 GSM, with a large plastisol print on the chest, using a low-migration, phthalate-free plastisol ink suitable for polyester (controlled under the customer RSL). Each shirt is folded in half with the print facing out and packed in an individual PE polybag, 36 pcs per carton.
- **Customer**: The athletic private label of a large US retail chain. Order 60,000 pcs, FOB $6.8, value $408,000.
- **Source of the requirements**:
  - Customer specification (not a legal requirement): packaged-aging anti-blocking ≥ grade 4. Customer method: print face against PE polybag film, 10 × 10 cm specimens, weighted to about 3.5 kPa, 24 h in a 50 °C oven, removed and cooled for 30 min, then peeled and rated against the customer's 5-grade photo scale (grade 5 no blocking, grade 1 print torn up on peeling);
  - Ink maker's technical data (supplier guidance, not a customer or legal requirement): cure at an ink film temperature of 150-160 °C, curable reducer no more than 10%.
- **Detection**: The first shipment of 30,000 pcs went in two containers in summer and reached the US DC after about 5 weeks by sea and rail. DC receiving inspection found prints stuck to the polybags; after tearing the bags open, some print surfaces had glossy marks and plastic film residue, and a few letters had lifted edges. A second shipment of 18,000 pcs was in transit, and the factory held another 7,000 pcs printed and packed plus 5,000 pcs cut but not yet printed.

---

## 2. 8D process

### D2: Problem quantification
1. The DC opened bags from 50 cartons (1,800 pcs), selected by the print date on the carton marks:

   | Print week | Packing practice that week | Pcs inspected | Stuck to bag | Marked after peeling |
   | :--- | :--- | :---: | :---: | :---: |
   | Week 1 | Left on a cooling rack after the dryer, then folded | 540 | 76 (14%) | 0 |
   | Weeks 2-3 | Folded and bagged about 2 minutes after the dryer | 1,260 | 655 (52%) | 302 (24%) |

2. Retained samples from the first shipment rated **grade 2** anti-blocking under the customer method (requirement ≥ grade 4).
3. Print wash durability: after 5 washes per the care label, the print showed no cracking or loss, so the problem was not poor adhesion from under-curing.

### D3: Containment and disposition
1. **Hold**: The DC held all 30,000 pcs of the first shipment and stopped putting them on shelf; the second shipment went straight to a quarantine area on arrival; the factory stopped printing and packing.
2. **100% sorting at the DC** (48,000 pcs across the first and second shipments, by a third-party sorting service, about 3 weeks): every piece was unbagged, peeled and the print face inspected.
   - First shipment: 25,350 pcs unmarked, 4,650 pcs (15.5%) marked or with lifted edges after peeling, slightly below the sampling estimate;
   - Second shipment: all produced with hot bagging; 14,580 pcs unmarked, 3,420 pcs (19%) marked. The marked rate was below the sampling result for the hot-bagging weeks, possibly because the second shipment was about 4 weeks in transit and arrived at the end of summer with less container heat; no temperature records exist to confirm this.
3. **Why marked pieces cannot be reworked**: A plastisol print is a continuous film of PVC resin fused with plasticizer; glossy marks pulled into the surface and embedded film residue cannot be removed, and the print cannot be stripped and reprinted. The 8,070 marked pieces had brand identification removed and were sold at a discount to off-price channels (about $1.5/pc), keeping the fiber content, origin and care labels; the brand's RN number is printed on the care and content label and stays with it, meeting the 16 CFR 303 requirement for manufacturer or dealer identity; the downgraded pieces are still sold to consumers as apparel, so the care instructions on that label, required by 16 CFR 423, are kept as well.
4. **Unmarked pieces**: The formula used for these goods is itself too soft (see D4); after cooling it rates only grade 3 under the customer method, so it could block again after rebagging. In trials, a sheet of silicone release paper between the print face and the bag rated **grade 4.5** under the customer method. The customer agreed in writing to a concession release of the unmarked pieces and the 7,000 pcs in factory stock with release paper and new bags.
5. **5,000 pcs cut but not printed**: Printed with the corrected formula and process (see D5) and released normally.
6. **Delivery**: The first shipment went on shelf about 3 weeks late.

### D4: Root cause analysis

#### 1. Mechanism
Plastisol is a paste of PVC resin particles dispersed in plasticizer; heated to its fusion temperature, the resin absorbs the plasticizer to form a continuous film, which reaches its final hardness only after cooling to room temperature. The higher the plasticizer ratio, the softer the film and the lower its softening temperature, and the more easily its surface turns tacky under heat and pressure. The prints were still warm when bagged, then heated in containers on a summer voyage and pressed down in full cartons, so the print surface gradually bonded to the PE bag film.

#### 2. Why the formula changed
- The PP samples were printed with 8% reducer and passed the customer anti-blocking test at grade 4.
- At the TOP sample review, the buyer commented that "the print is too stiff, we want it softer". The print shop raised the reducer to 20%, above the ink maker's recommended limit of 10%, without telling QA or retesting anti-blocking.

#### 3. Why hot bagging
From week 2 a second printing press was added, sharing one dryer tunnel with the first; to keep up output, the cooling rack after the dryer was removed and workers folded and bagged within about 2 minutes. An infrared thermometer on site showed print surfaces at 65-70 °C when bagged.

#### 4. Verification
- **Stratification**: In the D2 sampling table, week 1 and weeks 2-3 used the same formula (both 20%) and differed only in hot bagging: in the hot-bagging weeks the stuck rate rose from 14% to 52%, and marks appeared only in those weeks.
- **Single-factor gradient (reducer)**: The same pail of ink was mixed at 8%, 14% and 20%, printed on the same press under the same dryer conditions, cooled to room temperature and tested by the customer method: grade 4, grade 3.5 and grade 3 respectively.
- **Hot-bagging reproduction**: The 20% formula printed, not cooled and stacked and bagged directly at 65 °C, then aged by the customer method, rated grade 2, matching the first-shipment retained samples; the 8% formula bagged hot the same way rated grade 3.5.
- **Under-curing ruled out**: Temperature strips and a thermocouple showed an ink film temperature of 156-160 °C, within the ink maker's recommended range; no cracking after 5 washes.

#### 5. System causes
- The print formula (reducer ratio) was not a key parameter in the QCP, so changing it did not trigger retesting;
- The packing operation set no cooling time or surface temperature for prints;
- Anti-blocking was tested only once at PP stage, with no sampling in bulk.

### D5: Corrective actions
1. Reducer returned to 8% and written into the print process card; any change needs QA approval and an anti-blocking retest;
2. The cooling rack restored; prints may be folded only after the surface drops below 35 °C, spot-checked and recorded every shift;
3. Every print lot sampled for anti-blocking by the customer method, and packed only after passing.

**Side effects**: The 8% formula feels slightly stiffer than the 20% formula, which the buyer confirmed as acceptable; the cooling rack cuts print line output per shift by about 8%.

### D6: Verification
- The 5,000 pcs cut but not printed were produced with the new formula and cooling step in 3 print lots, all sampled at **grade 4** anti-blocking;
- 2 repeat orders of the style, 24,000 pcs in total, kept the new process; the DC opened 40 cartons (1,440 pcs) and over 8 weeks of observation found no bag blocking;
- Grade 4 only just meets the requirement, so as a precaution summer shipments of the style keep release paper over the print.

### D7: Standardization
1. The QCP lists the ink formula (including reducer ratio) and cooling before bagging as key parameters;
2. The customer's plastisol print specification adds "anti-blocking sampling on every bulk lot";
3. Hand-feel changes must be retested for anti-blocking and wash durability, not just reviewed for hand.

### D8: Loss and recovery
- Loss about **$66,661** (actual cost, goods at FOB less discount recovery): 4,650 marked pcs from the first shipment downgraded $24,645; 3,420 marked pcs from the second shipment downgraded $18,126; unbagging, sorting and repacking 48,000 pcs at the DC with release paper $20,640 (about $0.43/pc); repacking 7,000 pcs in factory stock $1,050; testing and tracing $2,200.
- Responsibility: The garment factory changed the approved formula and packing operation without notice and bears 80%; the buyer requested the hand change without asking for retesting, and the customer's QA accepted that the brand bears 20%.

---

## 3. Interview STAR

- **Situation**: "A polyester athletic T-shirt reached the DC by sea with the prints stuck to the polybags, and some left glossy marks when torn apart. The order was 60,000 pcs, and the first 30,000 pcs had already arrived."
- **Task**: "I had to establish the cause, decide what to do with the goods that had arrived and those in transit, and get later production back to normal."
- **Action**:
  1. Sampling stratified by print week showed marks only in the hot-bagging weeks; a reducer gradient test and a hot-bagging reproduction then confirmed two causes, an over-soft formula and hot bagging, and ruled out under-curing;
  2. 100% sorting at the DC: marked pieces downgraded with labels removed, unmarked pieces repacked with release paper, under a written customer concession;
  3. The 8% formula and cooling rack restored, the formula and cooling written into the QCP, and anti-blocking sampled on every lot.
- **Result**: "After correction anti-blocking recovered from grade 2 to grade 4. The cost was about $66,661 in downgrades, sorting and repacking, with 8,070 pcs sold as downgrades and the first shipment going on shelf about 3 weeks late; the garment factory bore 80% and the brand 20%."
