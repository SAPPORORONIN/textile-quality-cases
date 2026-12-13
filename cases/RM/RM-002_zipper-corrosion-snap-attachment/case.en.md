## 1. Background

- **Product**: trims for a sailing/outdoor technical jacket: a #8 metal center-front zipper (brass teeth, die-cast zinc-alloy pull, nickel-plated with a gunmetal finish) and prong snaps on the placket and hem
- **Customer**: a US outdoor and sailing gear brand (adult products; lead and cadmium controlled by the customer RSL, CPSIA not applicable)
- **Parties**: Trims QA (lead), trim purchasing, zipper supplier, hardware supplier, garment factory
- **Volume**: 120,000 jackets, FOB $30, goods value $3,600,000
- **Problem** (bulk trim verification and first-lot garment testing; before the verification reports came out, the garment factory had already attached zippers and set snaps on 20,000 pcs):
  1. **Salt spray**: the customer requires no substrate corrosion of the pull and smooth operation after 48 hours of ASTM B117 neutral salt spray. In testing, the pull showed heavy white corrosion products at **12 hours** and jammed at **24 hours**; the brass teeth darkened with slight verdigris, but the teeth themselves did not fail;
  2. **Snap strength**: after 5 washes of the first garments, prong-snap holding strength under ASTM D7142 was only **8.2 lbf** (customer requires ≥ 17 lbf), and the snaps pulled out of the placket together with the prong ring.

---

## 2. 8D process

```mermaid
flowchart TD
    D1[D1: Hardware and surface treatment team] --> D2[D2: Quantify: salt spray substrate corrosion at 12 h, jamming at 24 h / snaps 8.2 lbf]
    D2 --> D3[D3: Hold trim inventory + disposition of 20,000 pcs already assembled]
    D3 --> D4[D4: Root cause: thin porous plating on pulls + low setting pressure + no placket reinforcement]
    D4 --> D5[D5: Pull plating and electrocoat + setting pressure interlock + placket reinforcement]
    D5 --> D6[D6: Salt spray / holding strength / function verification]
    D6 --> D7[D7: SOP for weather-resistant hardware and snap setting]
```

### D2: Data

| Item | Method | Customer requirement | Result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Neutral salt spray | ASTM B117 (5% NaCl, 35 °C) | No substrate corrosion of the pull after 48 h, operating force within spec | White corrosion at 12 h, jammed at 24 h | S = 8 |
| Zipper crosswise strength | ASTM D2061 | ≥ 700 N | 820 N | Pass |
| Prong-snap holding strength (after 5 washes) | ASTM D7142 | ≥ 17 lbf | **8.2 lbf** | S = 8 |
| Snap unsnapping force | ASTM D4846 | Within customer range | Pass | — |
| Lead / cadmium | Customer RSL methods | Lead ≤ 100 ppm, cadmium per RSL | Old pull lead 25 ppm, cadmium not detected | Pass |

> The original report wrongly cited ASTM D4846 for snap "pull-off force": D4846 measures unsnapping force, and attachment strength should use ASTM D7142.

### D3: Containment and Disposition
1. **Hold**: 150,000 zippers and 600,000 snap sets in stock at the zipper supplier and garment factory were frozen; zipper attachment and snap setting were paused.
2. **The 20,000 pcs already assembled**:
   - **Zippers**: the teeth passed; only the pulls failed. The zipper supplier sent technicians to the garment factory to remove the top stops on every piece, fit new plated pulls and re-crimp the top stops, with an open-close check on every piece;
   - **Snaps**: the snap parts themselves passed; the problem was insufficient setting.
     - **Can they be re-set?**: the snap supplier's technician confirmed the prongs were bent only about 45° with no cracks, and could be re-pressed with the original die at the correct air pressure to complete the curl. A 200-piece trial gave 197 pcs with a cross-section curl close to 180° and no cracked prongs, and 3 with cracked prongs.
     - **Execution**: every snap on the 20,000 pcs was re-pressed with the correct die and pressure, with a visual check of each curl; pieces with cracked prongs or an incomplete curl (118 in total) had the snap removed, a TPU reinforcement patch heat-pressed behind the placket, and the snap reset 3 mm offset.
     - **Verification under the same conditions as the failure**: the 20,000 pcs were split into 10 lots, 5 pcs per lot washed 5 times with the customer program and tested to ASTM D7142: holding strength **19.6–23.4 lbf** (requirement ≥ 17 lbf; failed pieces were 8.2 lbf after washing); 24–27 lbf unwashed. Test pieces are counted in the loss.
     - **Why accept without reinforcement**: adding a reinforcement interlining to an assembled placket would require opening it, damaging the laminate fabric and seam tape. Re-set pieces were at least 19.6 lbf after washing, meeting the customer requirement; new production with a reinforcement interlining is 28.5–32.0 lbf, with more margin. After reviewing the data, the customer agreed in writing to release these 20,000 pcs as "re-set, not reinforced", with snap-detachment returns tracked separately (see D6).
3. **Zippers in stock**: the 150,000 zippers in stock had their pulls replaced by the zipper supplier and were redelivered.
4. **Loss**: pull replacement and re-setting about $95,000, with a delay of about 10 days; shared by the zipper supplier (plating) and the garment factory (snap setting).
5. **Why the delay was only about 10 days**: the zipper supplier's plating partner already had a copper–acid copper–nickel barrel plating line and a cathodic electrocoat line (used for other outdoor customers), so only plating thickness and process parameters had to change, with no new supplier needed. Schedule: sampling 2 days; open-close preconditioning plus 48 h salt spray and evaluation about 3 days, with bulk released once 48 h passed and the extended 96 h test running in parallel with bulk production; third-party testing of 3 lots about 5 days, in parallel with bulk. About 170,000 pulls (20,000 assembled pieces + 150,000 zippers in stock) were plated in batches, with the first 20,000 reaching the garment factory on day 6; replacing pulls and re-setting snaps on the 20,000 pcs took about 6 days, in parallel with plating of later batches. The garment factory's first shipment was about 10 days later than planned. Of the 150,000 zippers in stock, 100,000 were for the remaining 100,000 jackets of this order, and 50,000 were the zipper supplier's stock for the same brand's next-season repeat style; their pulls were replaced too, with the cost included in the $95,000 above.

### D4: Root Cause Analysis

#### 1. Why substrate corrosion at 12 hours and jamming at 24 hours?
- **Plating**: the die-cast zinc-alloy pulls were barrel plated in a fast process with too little copper underlayer and only **1.5–2.0 μm** of nickel (the customer hardware specification requires nickel ≥ 8 μm). Metallographic cross-sections showed many micropores in the plating.
- **Mechanism**: chloride ions in the salt spray reach the zinc-alloy substrate through the micropores. Zinc is more active than nickel, so each micropore forms a "small anode (zinc) + large cathode (nickel)" corrosion cell and the zinc dissolves rapidly; the white corrosion products (zinc hydroxides and basic chlorides) expand in volume, fill the gap between the pull and the teeth, and jam the slider.
- **Selection**: for a sailing product, pull material and plating system should have been assessed at the DFMEA stage; the tech pack for this style gave only color and size, with no corrosion requirement, a gap on the design side.
- **Teeth**: brass teeth darkening and forming a little verdigris in salt spray is normal and does not affect function, so **the teeth were not given thicker plating**: thicker plating changes tooth dimensions and engagement, and any coating would be worn off by the slider.

#### 2. Why did the snaps pull out?
- **Setting**: the snap-setting machine's air pressure was only 0.35 MPa (the machine specification is 0.55–0.60 MPa), and the lower punch stroke had not been adjusted. Cross-sections showed the prongs of the prong ring were bent only about 45° and not fully curled (they should form a closed curl of close to 180°), so they slid straight out under load.
- **Placket**: the placket was a single layer of 2.5-layer laminate with no reinforcement interlining, and the fabric at the prong holes could not carry the load.
- **System**: the setting machines had no pressure monitoring; the first article was checked only for appearance, with no holding-strength test.

#### 3. Why did trims go onto garments before release? (system root cause)
- The salt spray report on the pulls and the garment snap test report came out about 10 days after bulk cutting started; the garment factory attached zippers and set snaps to meet delivery, and had finished 20,000 pcs by the time the reports arrived.
- There was no interlock between the trim "release green card" and the sewing operations: Purchasing issued trims as soon as they arrived, and QA's trim verification ran as a parallel process rather than a condition for going on the line.

### D5: Corrective actions
1. **Pull surface treatment** (pulls and pull tabs only):
   - Die-cast zinc alloy: alkaline copper strike + acid copper + nickel ≥ 8 μm (total plating about 16 μm), then the gunmetal top finish;
   - A clear cathodic electrocoat after plating (about 5 μm, cured at the coating supplier's recommended temperature) to seal and reduce exposed micropores;
   - Plating thickness sampled every lot (metallographic cross-section or X-ray fluorescence thickness gauging; XRF measures thickness only and cannot detect porosity); porosity is controlled indirectly by accelerated corrosion: 10 pulls per lot screened with 24 h neutral salt spray (ASTM B117), judged by pits per piece, with any substrate corrosion spot triggering a full lot review.
2. **Teeth**: brass teeth keep the original process, with an anti-tarnish passivation added and the tech pack noting "slight discoloration of teeth is acceptable".
3. **Snap setting**:
   - An air-pressure sensor added to each setting machine, locking it automatically below 0.55 MPa;
   - Matching dies fitted and the stroke adjusted per the snap supplier's specification, with a cross-section curl check on the first article;
   - A reinforcement interlining added at the placket snap positions.
4. **DFMEA**: hardware for sailing/outdoor products states the salt spray rating, material and plating system at the design stage.
5. **RSL and Prop 65**: the new pulls changed the plating and top-finish system, so the first lots were retested to the customer RSL: pull lead 18 ppm, cadmium not detected; the brass teeth are low-lead brass, with the supplier's material certificate plus a spot test of 60 ppm lead. This style sells in California, where lead exposure from accessible metal parts is a common Prop 65 concern; assessed under the customer's Prop 65 program (lead in accessible metal parts ≤ 100 ppm, a customer requirement, not a legal limit), the new pulls and teeth are both within the limit and need no warning; any further plating or material change requires retesting.

### D6: Verification
- **Salt spray**: new pulls were first preconditioned with 500 open-close cycles (simulating wear of the electrocoat inside the slider), then run to 48 hours under ASTM B117 (the customer requirement), with no substrate corrosion and operating force within spec; to understand the margin, the test continued to 96 hours, and at 96 hours the pulls showed no white corrosion products, no red rust and no jamming, with operating force within spec. The test was stopped at 96 hours without the customer-defined failure occurring, so the result is recorded as **≥ 96 hours** (a censored value), not a time to failure. The report records white corrosion, red rust, jamming and changes in operating force, and never presents the hours as a "pass rate".
- **Snaps**: with the new process, holding strength after 5 washes was **28.5–32.0 lbf**; after 1,000 unsnapping cycles per ASTM D4846, the unsnapping force was stable with no loosening.
- **Bulk**: 3 consecutive trim lots (pulls, snaps) were tested lot by lot at a third-party lab, and all passed. One season after launch (fall/winter, with promotions and channel mix similar to last season's comparable jackets), verified returns for all quality reasons were **0.9%** of units sold (comparable jackets last season 1.0%), of which zipper-jamming and snap-detachment returns were 0.3% (comparable jackets last season 0.4%); the 20,000 re-set pieces and new production were counted separately, with snap-detachment returns of 0.08% and 0.05% respectively. Corrosion in sailing use takes longer to show, so one season cannot prove long-term corrosion resistance, and return tracking was extended to 12 months.

### D7: Standardization
1. Issued the "Weather-Resistant Metal Trims and Snap Setting SOP": pull plating system and thickness, salt spray rating, setting air pressure and dies, and first-article cross-section checks are controlled items;
2. Incoming trims are sampled for salt spray (at least 3 pulls per lot) and plating thickness;
3. The garment factory runs a D7142 holding-strength test on the first article of every setting machine every shift.
4. **Trim release interlock**: hardware trims (pulls, snaps) are issued to the line only after the salt spray, holding strength and RSL reports pass and QA issues the trim green card; when delivery is tight, only a written, approved at-risk quantity (no more than one shift's output) may go ahead.

---

## 3. Interview STAR Talking Points

- **Situation**: "On 120,000 sailing technical jackets, trim verification showed the zipper pulls had substrate corrosion at 12 hours of salt spray and jammed at 24 hours, against a 48-hour requirement; after 5 washes of the first garments, snap holding strength was only 8.2 lbf against 17 lbf."
- **Task**: "As trims QA, I had to find the root causes, deal with the 20,000 pcs already assembled, and bring later trims up to spec."
- **Action**:
  1. Metallographic cross-sections showed the zinc-alloy pulls had only 1.5–2 μm of porous nickel, so the zinc substrate corroded in salt spray and the corrosion products jammed the slider; the brass teeth only showed normal discoloration, so we reworked only the pulls and didn't add plating to the teeth;
  2. The snaps had too little setting air pressure, so the prongs never curled fully, and the placket had no reinforcement;
  3. For disposition, every one of the 20,000 pcs got a new pull and re-set snaps with sampled destructive testing; the 150,000 zippers in stock got new pulls;
  4. For correction, the pulls moved to a copper strike + thick nickel + electrocoat seal, the setting machines got an air-pressure interlock, and the placket got a reinforcement interlining.
- **Result**: "After open-close preconditioning, the new pulls passed 48 hours of salt spray and still showed no substrate corrosion or jamming when the test was stopped at 96 hours (recorded as ≥ 96 hours); snap holding strength was 28.5–32 lbf. Rework cost about $95,000, shared by the zipper supplier and the garment factory, and delivery slipped only 10 days."
