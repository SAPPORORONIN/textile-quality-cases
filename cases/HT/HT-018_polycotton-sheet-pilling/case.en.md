## 1. Background

- **Product**: Poly-cotton sheet set (flat sheet + fitted sheet + 2 pillowcases), 50/50 polyester/cotton 200-thread-count percale, pigment print.
- **Customer**: Home private label of a large US retail chain.
- **Order**: 60,000 sets, FOB $14, value $840,000. Fabric came from a vertically integrated weaving-dyeing-finishing mill, with yarn from its partner spinning mill.
- **Source of the requirement**: The customer's fabric specification requires ASTM D3512 random tumble pilling (30 min, tested after 5 home launderings per AATCC 135) ≥ 3.5. This is a customer requirement, not a legal one.
- **Detection**: The first 18,000 sets were packed and awaiting shipment when a third-party lab ran the pre-shipment test: pilling **2.0**, with all three components (flat sheet, fitted sheet, pillowcase) failing; the mill's retained fabric lots retested at 2.0-2.5. Fabric lots of the same style and specification last season had pilled at 3.5-4.0.

---

## 2. 8D process

### D1: Team
QA (lead), the fabric mill's technical department, the spinning mill, the bedding factory, sourcing and a third-party lab.

### D2: Problem quantification

| Item | Method | Requirement/confirmed value | Result |
| :--- | :--- | :--- | :--- |
| Pilling | ASTM D3512, 30 min, after 5 washes per AATCC 135 | ≥ 3.5 | **2.0** (retained fabric lots 2.0-2.5) |
| Polyester staple specification | Spinning mill raw material receiving records and fiber supplier certificates | Development approval record: low-pill polyester (not a locked parameter in the fabric spec) | This season's yarn lots used regular polyester |
| Yarn twist factor | Spinning process sheet and twist retest on retained yarn | Last season's spinning process value 3.6 (not in the fabric spec) | This season's yarn lots 3.3 |

### D3: Containment and disposition
1. **Stop production**: The bedding factory stopped cutting; the fabric mill stopped printing and froze all fabric in process.
2. **18,000 packed sets (downgraded)**: Pilling comes from the fiber and yarn structure; finished products cannot be singed or sheared again, and an anti-pilling finish trialed on retained samples reached only 2.5-3.0, still short of 3.5. The customer rejected the goods. With the customer's written consent the brand labels were removed and the goods sold as unbranded product to an off-price channel, with residual value about 35% of FOB; after de-labeling, fiber content, country of origin and dealer identity were relabeled under the FTC Textile Fiber Products Identification rules (16 CFR 303).
3. **162,500 m of bleached fabric awaiting printing (redeployed)**: The customer's print had not yet been applied. The mill redeployed it as pocketing fabric, which has no pilling requirement, sold under its actual content and specification, at a price difference of about 45% of the original $0.95/m.
4. **Rest of the order**: The customer cancelled the 18,000 downgraded sets without replacement; the remaining 42,000 sets went back to low-pill polyester and the original twist factor and were re-spun, rewoven, bleached, printed and sewn. From detection, the low-pill polyester took about 4 weeks to arrive (in parallel with the spinning trial), spinning about 2 weeks, weaving about 3 weeks, bleaching and printing about 2 weeks, sewing and packing about 2 weeks; delivery came about 13 weeks after detection, about 11 weeks later than the original date, with a 5% late-delivery discount on FOB under the contract. The affected yarn had all been woven into fabric, so no yarn remained to be dispositioned.

### D4: Root cause analysis

#### 1. Why was pilling severe
Pilling in poly-cotton fabrics comes mainly from the high strength and flex resistance of polyester: laundering and abrasion pull fiber ends to the surface where they entangle into pills, and high-tenacity polyester anchors the pills firmly, so they do not fall off and keep accumulating. Low-pill polyester has a lower molecular weight and lower single-fiber tenacity and flex resistance, so pills break off once formed. A lower twist factor loosens fiber cohesion in the yarn, so fiber ends are pulled out more easily, making pilling worse.

#### 2. Why were the fiber and twist changed
Low-pill polyester was in short supply at the spinning mill, with lead time extended by about 4 weeks. To protect delivery, the spinning mill substituted regular polyester and lowered the twist factor from 3.6 to 3.3 to raise ring-spinning output. Neither change was notified in writing to the fabric mill or the brand; the fabric mill's yarn receiving check tested only count and strength, and regular polyester actually gave higher strength, so the yarn "passed".

#### 3. Verification (retained-sample trace + single-factor spinning trial)
**Retained-sample trace**: The fabric mill keeps fabric samples by yarn lot. Last season's and this season's fabric lots were grouped by the yarn lot used and retested (ASTM D3512, after 5 washes):

| Yarn lot group | Fabric lots | Pilling |
| :--- | :---: | :---: |
| Last season: low-pill polyester, twist factor 3.6 | 9 lots | 3.5-4.0 |
| This season: regular polyester, twist factor 3.3 | 7 lots | 2.0-2.5 |

Both factors changed between the two groups, so this only shows the problem comes from the yarn and cannot separate main and contributing causes.

**Single-factor spinning trial**: The spinning mill still had about 2 t of last season's low-pill polyester in stock, and spun a small lot from it at this season's twist factor of 3.3; the fabric mill wove and finished it with the bulk process, and 3 specimens tested per D3512 gave pilling grade 3.0. Compared with this season's bulk (regular polyester, 3.3), switching back only the fiber gained about 1 grade; compared with last season (low-pill polyester, 3.6), the lower twist factor cost about 0.5 grade. The fiber substitution is the main cause and the lower twist factor a contributing factor. With only one trial lot and 3 specimens, the magnitudes are estimates. Spinning, weaving and finishing the trial took about 3 weeks, in parallel with procuring the low-pill fiber.

#### 4. System cause
- The fabric specification stated only "50/50 polyester/cotton" and yarn count; low-pill polyester appeared only in the development approval record (a technical annex to the fabric supply contract) and was not a locked parameter in the fabric specification or purchase contract, so neither yarn receiving nor incoming inspection checked it;
- The bedding factory's incoming inspection tested strength, shrinkage and colorfastness, but not pilling;
- The spinning mill's raw material substitution triggered no retest by anyone.

### D5: Corrective actions
1. The fabric specification lists "low-pill polyester (with fiber supplier and grade)" and twist factor as locked parameters; changes need a written request and a pilling retest;
2. The fabric mill checks fiber certificates at yarn receipt and weaves a small sample from each yarn lot for a pilling test;
3. The bedding factory tests pilling on every fabric lot and cuts only after it passes;
4. A raw material substitution notification clause was added to the supplier manual and written into the fabric supply contract.

### D6: Verification
- The first 6 fabric lots from the new yarn pilled at 3.5-4.0, minimum **3.5**; finished-goods samples from the first 3 production lots were all 3.5 or better.
- Pilling is graded data, so only pass rate and grade distribution are reported; no Cpk is calculated.

### D7: Standardization
1. The specification template for poly-cotton and polyester-blend fabrics gained a "fiber grade and twist factor" field;
2. The incoming inspection checklist added pilling testing by fabric lot;
3. The PFMEA added "raw material substitution" as a failure cause, controlled by contract locking and incoming verification.

### D8: Loss and recovery
- Loss about **$269,169** (actual cost, goods at FOB): 18,000 packed sets de-labeled and downgraded about $163,800 (FOB less about 35% residual value); price difference on 162,500 m of fabric redeployed as pocketing about $69,469; late-delivery discount $29,400 (5% of FOB on 42,000 sets); testing, the spinning trial and re-inspection about $6,500.
- Responsibility: The fabric mill's technical department signed the development approval record confirming low-pill polyester, and that record is a technical annex to the fabric supply contract; the contract prohibits changing the fiber specification confirmed in the annex without written consent. The spinning mill is the fabric mill's own chosen partner, and the fabric mill answers for its raw material changes, so the downgrade loss and fabric price difference were borne by the fabric mill (including spinning); the late-delivery discount and testing costs were split equally between the fabric mill and the bedding factory, because the bedding factory's incoming inspection did not test pilling. In total the fabric mill bears about $251,219 and the bedding factory about $17,950.

---

## 3. Interview STAR

- **Situation**: "60,000 poly-cotton sheet sets; the first 18,000 sets tested at pilling 2.0 before shipment, against a customer requirement of 3.5."
- **Task**: "I had to find the cause of the pilling, decide what to do with packed goods and fabric in process, and get the remaining deliveries back on track."
- **Action**:
  1. The spinning records showed regular polyester had replaced the fiber confirmed at development and the twist factor had dropped from 3.6 to 3.3; a retained-sample trace and a single-factor spinning trial confirmed the fiber substitution as the main cause and twist as a contributing factor.
  2. Disposition: the 18,000 packed sets were de-labeled and downgraded; 162,500 m of unprinted fabric was redeployed as pocketing; the remaining 42,000 sets were re-spun and rewoven.
  3. Low-pill polyester and twist factor were written into the fabric specification and contract, and pilling is now tested on every incoming fabric lot.
- **Result**: "Fabric from the new yarn pilled at 3.5-4.0. The cost was a loss of about $269,169 and a delay of about 11 weeks, and the customer cancelled 18,000 sets; the fabric mill bore most of the loss (about $251,219, based on the development approval record it signed, which is a contract annex), with the late-delivery discount and testing costs split equally between the fabric mill and the bedding factory."
