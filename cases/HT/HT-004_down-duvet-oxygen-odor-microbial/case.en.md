## 1. Background

- **Product**: 800 FP, 95% white goose down all-season duvet insert, labeled as Hungarian origin, RDS certified; the packaging originally carried "Hypoallergenic"
- **Fabric**: 380T down-proof cotton sateen
- **Customer**: a high-end US home catalog and e-commerce retailer
- **Parties**: QA (lead), down raw-material purchasing, down washing plant, insert sewing factory, Sourcing, an IDFB-accredited lab
- **Order**: 20,000 pcs, FOB $180, goods value $3,600,000
- **Problem**: after the first 5,000 pcs reached the US DC, the customer's receiving inspection and third-party confirmation failed them:
  1. **Odor**: **3.5** on the IDFB odor assessment (customer requires ≤ 1);
  2. **Oxygen number**: **28.5 mg O₂/100 g** (customer/industry requirement ≤ 10);
  3. **Turbidity**: **300 mm** (requirement ≥ 500 mm);
  4. **Microbial**: total mesophilic aerobic count **4.8 × 10⁵ CFU/g** (customer specification ≤ 10³ CFU/g), with coliforms detected.
  - These are IDFB/customer requirements, **not US legal limits**; the FTC down guides were rescinded in 1998, but claims about down content, fill power, origin and "hypoallergenic" must still be substantiated under FTC Act Section 5.

---

## 2. 8D process

```mermaid
flowchart TD
    D1[D1: Down biochemistry and hygiene team] --> D2[D2: Quantify: oxygen number 28.5 / odor 3.5 / turbidity 300 / counts over limit]
    D2 --> D3[D3: DC hold + stop filling + open inserts to recover down]
    D3 --> D4[D4: Root cause: washing cut (main) + high residual fat + insufficient drying; raw feather storage (unverified)]
    D4 --> D5[D5: Restore raw material and washing process + drying validation]
    D5 --> D6[D6: Release by wash lot]
    D6 --> D7[D7: Down biochemical and traceability QCP + claim review]
```

### D2: Data

| Item | Method | Requirement (customer/industry) | Arrival result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Oxygen number | IDFB (potassium permanganate titration) | ≤ 10.0 mg O₂/100 g | **28.5** | S = 8 |
| Odor | IDFB odor assessment | ≤ 1 | **3.5** | S = 8 |
| Turbidity | IDFB turbidity | ≥ 500 mm | **300 mm** | S = 7 |
| Fat content | IDFB fat content (solvent extraction) | 0.5–1.5% | **2.65%** | S = 7 |
| Mesophilic aerobic count | Customer-approved microbial count method | ≤ 10³ CFU/g, indicator organisms not detected | **4.8 × 10⁵ CFU/g**, coliforms detected | S = 8 |
| Fill power | IDFB fill power | ≥ 800 FP | 790–810 FP | Pass |

### D3: Containment and Disposition
1. **Hold**: the DC held 5,000 pcs; 6,000 finished pcs at the factory were stopped from shipping; the 9,000 not yet filled were paused.
2. **Checking the same down**: all 4 wash lots from the washing plant in the same period were tested: oxygen number 22–31, all failing.
3. **Can it be saved?**: the insert's outer fabric cannot be used to "wash the down inside"; the only option is to open the inserts and recover the down. A trial on 50 pcs: the recovered down, rewashed with the new process, reached oxygen number 4.6, odor 1 and passing counts, but rewashing lowered fill power to **760 FP**, which can no longer support an 800 FP claim.
4. **Disposition**:
   - The 5,000 pcs at the DC were returned to the factory (freight about $38,000) and opened together with the 6,000 at the factory to recover the down;
   - The recovered down, after passing rewash tests, was used in the brand's **750 FP product line** (retested and labeled at the actual fill power and down content; this down had never been used by consumers and is not secondhand filling, but it was still registered and labeled per the stuffed-article label laws of the states of sale);
   - The old outer shells had absorbed the odor and were all scrapped;
   - The 11,000 800 FP inserts were remade with newly purchased raw down; raw material purchasing and production took about 7 weeks, and the customer accepted the extension.
   - **The 9,000 unfilled inserts**: the corresponding washed down, about 8.1 tonnes (about 0.9 kg each), all came from the 4 failing wash lots above. It went back to the washing plant and was rewashed with the new process; sampled oxygen number was 4.2–5.0 with passing counts, but fill power was 755–770 FP, so like the recovered down it moved to the 750 FP product line; these 9,000 inserts were made with newly purchased raw down.
5. **Claims**: the "Hypoallergenic" claim on the packaging had no reliable test basis and, after confirmation with Legal, was **removed from the packaging and website**.
6. **Loss**: about $690,000 (actual cost): return freight from the DC $38,000; opening 11,000 inserts to recover down $66,000; rewashing about 18 tonnes of down (about 9.9 tonnes recovered from opened inserts and about 8.1 tonnes intended for unfilled inserts) $90,000; 11,000 outer shells scrapped $154,000; price difference of about $15/kg on about 18 tonnes of down moved from 800 FP to 750 FP, $270,000; air freight and allowances from the delay $72,000. Under the contract, the washing plant bears 85% (cut washing without approval, insufficient drying); the brand bears 15% itself (filled the inserts without release testing by wash lot).
7. **Origin claim check**: the washing plant's raw feather purchase contracts, slaughterhouse certificates and RDS transaction certificate chain were pulled; the raw feathers came from two slaughterhouses in Hungary and the chain was complete, so the original lot's "Hungarian origin" claim was true. The down rewashed and moved to the 750 FP line goes into a multi-origin blended product whose packaging states no origin, labeling only the measured down content and fill power.

### D4: Root Cause Analysis

#### 1. Why were oxygen number and microbial counts over the limits?
- **Raw feathers (a possible contributing factor, not verified separately)**: after slaughter, the raw feathers sat in damp conditions for more than 72 hours before the first wash, and skin flakes and blood proteins may have broken down under microbial action. The comparison test below used the same batch of raw feathers and changed only the washing process, so it cannot prove that overlong storage was a cause; and the same raw feathers washed with the original process had an oxygen number of only 5.8, showing that overlong storage alone was not enough to fail. A storage time limit is included as a preventive measure in D5.
- **Washing**: to save water and power, the washing plant cut the specified wash and rinse baths by about half and used no protein-removing detergent, leaving a lot of soluble organic matter on the clusters. Oxygen number measures organic matter in the water extract that potassium permanganate can oxidize; the more residue, the higher the oxygen number.
- **Verification**: the same batch of raw feathers was washed once with the original process and once with the shortened process, giving oxygen numbers of 5.8 and 27.4. The test changed only the washing process, proving the primary cause was **the reduced number of wash baths**.

#### 2. Why the animal odor?
- Fat content was 2.65% (requirement 0.5–1.5%). Excess natural oil hydrolyzed and oxidized in the hot, humid conditions of ocean transit, producing volatiles such as short-chain fatty acids; the high microbial load made the odor worse.
- Drying was only 15 minutes at 95 °C, leaving the down's moisture content high and microbes not effectively reduced.

#### 3. System causes
- Washing process parameters (number of baths, chemicals, drying temperature and time, moisture content) were not controlled;
- There were only the washing plant's own outgoing reports; the brand did no release testing of oxygen number, odor and microbes by wash lot;
- Claims such as "hypoallergenic" and "Hungarian origin" had no compliance review or archived evidence.

### D5: Corrective actions
1. **Raw feathers**: first washing or refrigeration within 24 hours of slaughter; feathers held longer may not be used for this style; raw feather lots are linked to slaughterhouse records to support origin claims.
2. **Washing**: the specified wash and rinse baths restored, with protein-removing, degreasing detergents, and fat content controlled to 0.8–1.2% (over-degreasing makes down brittle and lowers fill power).
3. **Drying and hygiene**: hot-air drying temperature and time set by equipment validation (110–120 °C for at least 30 minutes in this case), with outgoing moisture ≤ 13%. The purpose of drying is to bring microbes below the customer limit, verified by microbial testing of every lot; **no claim of sterility or spore removal is made**. High-temperature saturated steam damages keratin and lowers fill power, so it was not used.
4. **Protecting fill power**: fill power is tested on every wash lot to confirm the process changes have not taken FP below 800.
5. **Claim management**: origin, RDS (transaction certificate chain), fill power and down content claims each carry evidence and go on packaging only after compliance review.

### D6: Verification
- The first 6 wash lots on the new process were released lot by lot: oxygen number **3.9–4.8**, odor **≤ 1**, turbidity **≥ 500 mm**, fat content 0.9–1.1%, total count **< 10³ CFU/g** with no indicator organisms, fill power **800–820 FP**.
- The 11,000 remade inserts and the 9,000 newly produced inserts were sent by lot to the IDFB-accredited lab and shipped after all passed.
- One season after launch, verified returns for all quality reasons were **0.7%** of units sold, of which odor-related returns were 0.4%.

### D7: Standardization
1. Established the "Down Biochemical and Traceability QCP": oxygen number, turbidity, odor, fat content, microbes and fill power tested on every wash lot;
2. Washing and drying parameters are controlled, with changes through an ECN;
3. A packaging claim review checklist: each claim maps to a test report or certificate, and nothing is printed without review.

---

## 3. Interview STAR Talking Points

- **Situation**: "20,000 800 FP goose down duvet inserts: when the first 5,000 reached the US DC, testing showed oxygen number 28.5, odor 3.5 and microbial counts two orders of magnitude over the limit."
- **Task**: "I had to dispose of the filled product, find the root cause in washing, and confirm the packaging claims were substantiated."
- **Action**:
  1. Ran an open-and-rewash trial on 50 inserts: hygiene could be restored, but fill power fell to 760, so the rewashed down moved to the 750 FP line and the 800 FP inserts were remade with new raw material;
  2. Proved with a comparison wash of the same raw feathers that the primary cause was the cut in wash baths; overlong storage of raw feathers was only a possible contributing factor, not verified separately, so a 24-hour limit was added as prevention;
  3. Restored the washing process, used validated drying conditions to bring counts within limits, and released by wash lot;
  4. With Legal, removed the unsupported 'hypoallergenic' claim and backed the origin and RDS claims with traceability evidence.
- **Result**: "With the new process, oxygen number was 3.9–4.8, odor ≤ 1 and counts passed, with fill power kept above 800. Under the contract, the washing plant bore 85% of the loss of about $690,000 and the brand 15%; more importantly, every packaging claim is now backed by evidence."
