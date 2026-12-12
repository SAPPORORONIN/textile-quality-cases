## 1. Background

- **Product**: Polyester shower curtain, 72 × 72 in; the header is the face fabric folded three times with a polyester interlining, with 12 metal grommets. The order specifies nickel-plated brass grommets, and the package is printed with "rustproof grommets".
- **Customer**: The private label of a large US home retail chain. Order 36,000 pcs, FOB $4.2, value $151,200.
- **Source of the requirements**: Customer specification (not a legal requirement): grommet base metal is brass; grommets set in the curtain show no base-metal corrosion (red rust or verdigris) after 24 h of ASTM B117 neutral salt spray (5% NaCl, 35 °C). The "rustproof" claim on the package rests on this.
- **Detection**: The customer requires every production lot to be tested by a third-party lab before shipment. Grommets on curtains from production lot 3 showed red rust at the rolled flange after only **4 h** of salt spray; the lab checked them with a magnet, and they were attracted. Production lots 1 and 2 had passed earlier.

---

## 2. 8D process

### D2: Problem quantification
The hardware supplier delivered the grommets in 4 lots of 108,000 sets each (432,000 sets in total, equal to 36,000 pcs × 12). The curtain factory had produced 24,000 pcs; by the grommet issue records:

| Grommet lot | Magnet check | XRF base metal | Curtains fitted | Unused |
| :--- | :--- | :--- | :---: | :---: |
| A | Not attracted | Copper-zinc alloy (about 65/35) | 9,000 pcs | 0 |
| B | Not attracted | Copper-zinc alloy (about 65/35) | 9,000 pcs | 0 |
| C | Attracted | Iron base, nickel plating about 3 µm | 6,000 pcs | 36,000 sets |
| D | Attracted | Iron base, nickel plating about 3 µm | 0 | 108,000 sets |

The 12,000 pcs already shipped all came from lots A and B.

### D3: Containment and disposition
1. **Isolate**: The remaining 36,000 sets of lot C and 108,000 sets of lot D, 144,000 sets in total, were quarantined and returned to the hardware supplier for replacement; grommet setting was suspended.
2. **6,000 pcs fitted with lot C grommets** (packed, not shipped):
   - Two options were compared: scrapping the whole pieces would lose $25,200 of goods value; replacing the grommets costs about $0.9 per piece.
   - 200 pcs were trialed: the steel grommet flange was cut open with a grommet removal cutter and the grommet taken out, and a brass grommet of the same size set in the original hole. Grommet pull-out tested by the customer method passed; on 6 pcs (3%) the fabric and interlining at the hole edge were cut and the reset grommet was not secure.
   - Decision to rework: 5,820 pcs reset, sample-tested, repacked and released; 180 pcs with cut headers scrapped. With customer agreement, the order was short-shipped by those 180 pcs.
3. **Lots A and B**: Brass grommets, 18,000 pcs in total, including the 12,000 pcs already shipped and the 6,000 pcs in stock; not affected and released. To rule out mixing at line changeovers, the 6,000 pcs in stock were rechecked one by one with a magnet, and no steel grommets were found.
4. **Delivery**: Removal, resetting and retesting took about 2.5 weeks; the remaining 12,000 pcs resumed after the hardware supplier delivered replacement brass grommets (it bought brass strip urgently from another strip mill, about 10 days). The original plan was to ship the whole order about 3 weeks after the problem was found; removal and retesting ran while waiting for grommets, the 12,000 pcs took about 2.5 weeks to produce once the brass grommets arrived, and with final inspection and booking the whole order shipped about 5 weeks after the problem was found, about 2 weeks late.

### D4: Root cause analysis

#### 1. Mechanism
Nickel has a higher potential than steel. Wherever the nickel plating has pores or cracks, the exposed steel becomes the anode and corrodes in a concentrated way in salt spray or humidity, quickly showing red rust. When a grommet is set, the flange is split and rolled, cracking the plating there, so red rust appears first at the flange. Brass contains no iron and does not form red rust; copper-zinc alloy with damaged plating corrodes much more slowly.

#### 2. Why the material changed
The hardware supplier ran short of brass strip and, to meet delivery, stamped lots C and D from nickel-plated cold-rolled steel, which looks the same as plated brass parts; it did not tell the curtain factory, and the COA shipped with the goods still said "brass".

#### 3. Verification
- **Material**: 5 grommets from each of the 4 lots were checked by XRF, with results in the D2 table; lots A and B are not magnetic, lots C and D are.
- **Salt spray comparison** (grommets on 5 curtains each): set lot A brass grommets showed a little verdigris at the flange only after 72 h; set lot C steel grommets showed red rust at 4 h; unset lot C grommets showed red rust at 16 h, showing that plating cracks at the flange during setting bring corrosion forward.
- **Supplier records**: Material issue records show lots C and D were made from cold-rolled steel strip, consistent with the results above.

#### 4. System cause
- The curtain factory's incoming inspection checked grommet appearance, dimensions and quantity only, not material;
- The supplier's material change was not approved by the customer, and the COA was not filled in from the actual lot;
- The customer's salt spray test was done only before shipment, so 6,000 pcs had already been fitted when the problem was found.

### D5: Corrective actions
1. Curtain factory incoming inspection: 20 grommets per carton of every lot checked with a magnet, 5 per lot by XRF, issued only when the material matches the order;
2. Hardware supplier: material or source changes require a written request in advance and customer approval; the COA carries the material certificate of that lot;
3. After setting, each grommet lot first gets a 24 h salt spray first-article test before bulk setting.

### D6: Verification
- Reworked lots sampled lot by lot: grommet pull-out passed, no base-metal corrosion after 24 h of salt spray; extended to 72 h, a little verdigris appeared at the flange, the same as lot A;
- The replacement brass grommets (3 lots) all passed magnet and XRF checks at incoming inspection, and the remaining 12,000 pcs passed pre-shipment salt spray.

### D7: Standardization
1. The trim specification states base metal and plating requirements for metal grommets, hooks and similar parts, with the incoming material verification method;
2. Under FTC Act §5, which requires a reasonable basis before making an objective performance claim, products with a "rustproof" claim file the basis of the claim (material and salt spray results) with each production lot;
3. The PFMEA adds "wrong grommet material" as a failure cause, controlled by incoming magnet and XRF checks.

### D8: Loss and recovery
- Loss about **$10,496** (actual cost, goods at FOB): grommet replacement labor on 6,000 pcs $5,400; 180 pcs scrapped $756; 72,000 sets of replacement brass grommets $1,440; testing and tracing $1,600; repacking and overtime $1,300. The 144,000 returned sets of steel grommets were replaced by the supplier and are not counted as loss.
- Responsibility: The hardware supplier substituted the material without approval and issued an untrue COA, so under the trim supply agreement it bears removal and resetting labor, scrap, replacement grommets and repacking overtime; the curtain factory bears testing and tracing, because its incoming inspection checked only appearance and dimensions.

---

## 3. Interview STAR

- **Situation**: "In pre-shipment salt spray testing of shower curtains, the grommets of lot 3 showed red rust at 4 h, against a customer requirement of no base-metal corrosion at 24 h, and the package was printed with 'rustproof grommets'."
- **Task**: "I had to find the cause, identify the affected curtains and grommets, and stop trim materials from being substituted again."
- **Action**:
  1. Magnet and XRF checks confirmed that grommet lots C and D were nickel-plated steel, traced to the hardware supplier substituting for short brass strip while the COA still said brass;
  2. Grommet issue records pinned the scope to 6,000 pcs; after a trial, brass grommets were reset in the original holes and cut pieces scrapped; all unused steel grommets were returned;
  3. Incoming inspection added magnet and XRF material checks, and material changes now need customer approval.
- **Result**: "The replacement brass grommets showed base-metal corrosion only after 72 h of salt spray, and goods already shipped were not affected. The cost was about $10,496 in rework, scrap and testing, with 180 pcs scrapped and the whole order about 2 weeks late, borne mainly by the hardware supplier."
