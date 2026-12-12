## 1. Background

- **Product**: children's fleece zip hoodie, sizes 4–12 (a children's product, subject to the CPSIA)
- **Customer**: a large US retail chain
- **Parties**: QA and Compliance (overall lead), Sourcing, Legal (outside US compliance counsel), the zipper supplier, the garment factory, a CPSC-accepted third-party lab
- **Order**: 120,000 pcs, FOB $15, goods value $1,800,000
- **Event**:
  The event took place in the second half of 2026, after certificate eFiling under 16 CFR 1110 had taken effect (from 2026-07-08). The first lot of 40,000 pcs was entered with the original CPC data filed electronically with the entry, and was sampled by CPSC at the **Port of Long Beach**. CPSC then issued a notice of violation:
  1. **Hood drawstring**: the hood had a polyester drawstring with plastic cord stoppers on both ends. For children's upper outerwear in sizes 2T–12, a hood/neck drawstring is itself a substantial product hazard under 16 CFR 1120.3, regardless of length.
  2. **Lead in coating**: the green coating on the center-front metal zipper pull had **240 ppm** total lead, above the **90 ppm** limit of CPSIA Sec. 101(f) / 16 CFR 1303.
  - **Possible consequences**: under CPSA Section 17, nonconforming goods are refused admission; the importer may apply to recondition them under bond, supervised by CPSC and Customs; goods not reconditioned are destroyed by default unless export is permitted on application. The goods had not entered US commerce, so after Legal's assessment no market recall was triggered; administrative penalties are not an automatic consequence of detention.

---

## 2. 8D process

```mermaid
graph TD
    D1[D1: Team of QA/Compliance + counsel + lab] --> D2[D2: Confirm the provisions violated and the scope affected]
    D2 --> D3[D3: Hold all 120,000 pcs + zipper inventory]
    D3 --> D4[D4: Root cause: CPC testing did not cover the bulk trim lot + no size-range drawstring rule in the tech pack]
    D4 --> D5[D5: Approved supervised reconditioning + factory ECN]
    D5 --> D6[D6: Piece-by-piece verification + third-party retest + reissued CPC]
    D6 --> D7[D7: PLM size-range rules + trim lot testing + change control]
```

### D1: Team
- **Lead**: Director of QA & Compliance
- **Members**: US compliance counsel, Sourcing VP, factory general manager, technical lead of the CPSC-accepted lab, customs broker

### D2: Facts of the violation

| Item | Basis | Requirement | Found | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Hood drawstring | 16 CFR 1120.3(b); ASTM F1816 | No hood/neck drawstrings on upper outerwear in sizes 2T–12 (waist/bottom have separate rules) | 14-inch drawstring threaded through the hood, with hard cord stoppers on both ends | S = 10 |
| Total lead in coating | CPSIA Sec. 101(f); 16 CFR 1303; method CPSC-CH-E1003 | ≤ 90 ppm | Green zipper-pull coating **240 ppm** | S = 10 |

The two items differ in kind: coating lead is a children's product safety rule that must be tested by a CPSC-accepted third-party lab and covered by the CPC; the hood drawstring is a substantial product hazard determined under CPSA 15(j) in 16 CFR 1120.3, which is not a rule that third-party testing and the CPC cover, so only design rules and physical inspection can catch it.

- **Scope**: 40,000 pcs at the port; 40,000 pcs packed at the factory; 40,000 pcs in production. All three used the same style and the same lot of green zipper pulls.

### D3: Containment and Disposition
1. **Port**: within the deadline set by CPSA Section 17, counsel submitted a reconditioning application describing the rework method, location, staff, verification and retest plan; the goods were held in a customs bonded warehouse pending approval.
2. **Factory**: the 40,000 packed pcs were stopped from shipping and red-tagged; production of the 40,000 in-process pcs was stopped.
3. **Trims**: 150,000 green zipper pulls from the same lot were sealed, and a quality notice was sent to the zipper supplier with evidence preserved. After evidence samples were retained, the rest were returned to the zipper supplier for scrapping, not to be used on any style, at the supplier's cost under the contract.
4. **Market check**: confirmed that no other lot of the style had entered and been sold; all other children's styles supplied by the same zipper maker were sent for testing.
5. **Disposition by portion**: the 40,000 pcs in port were reconditioned under supervision (D5); the 40,000 packed pcs were reworked at the factory; the 40,000 in-process pcs were redesigned through an ECN.

### D4: Root Cause Analysis

#### 1. Why was there a drawstring on children's wear?
- **Why 1**: the children's pattern was graded down directly from the matching adult style (a family set) and kept the hood drawstring channel.
- **Why 2**: PDD did not open a separate tech pack for the children's style; the spec sheet was carried over from the adult style.
- **Why 3**: the PP sample was approved for appearance by Merchandising, with no compliance participation.
- **Why 4 (system root cause)**: the PLM did not trigger drawstring rules by "product type + size range", and tech pack release had no compliance sign-off.

#### 2. Why was the lead in the coating over the limit?
- **Why 1**: the pigment in the green zipper-pull coating contained lead (lab composition analysis pointed to a chrome-yellow type pigment).
- **Why 2**: in peak season, the main zipper supplier **subcontracted the coating of green zipper pulls to a small paint shop without notice**.
- **Why 3**: the third-party testing behind the CPC was done before production on same-color samples made by the main zipper supplier itself; **the test samples were not from the same lot or the same processor as the bulk trims**.
- **Why 4 (system root cause)**: there was no requirement to "test bulk trims by color/lot", and no notification clause for supplier changes and subcontracting; the garment factory's IQC had no XRF screening. In other words, the basis on which the CPC was issued did not match the actual bulk goods; this is a more fundamental gap than "a small subcontracted workshop".

### D5: Corrective actions

#### 1. Reconditioning the 40,000 pcs in the bonded warehouse (carried out after written CPSC approval, received after about 4 weeks)
- **Drawstrings**: every drawstring and cord stopper was pulled out, quarantined and destroyed; the drawstring openings were closed per the approved plan so a drawstring cannot be threaded again.
- **Zipper pulls**: the zipper teeth (brass substrate) tested compliant, so only the pulls were replaced. A professional rework team removed the top stops, fitted new pulls that had passed third-party testing, and re-crimped the top stops; it was first trialed on 200 pcs, verifying repeated opening and closing, top-stop pull strength and appearance, before the full run.
- **Verification**: every piece was confirmed and recorded by an independent verifier; ANSI/ASQ Z1.4 sampling was used only to audit rework quality and did not replace piece-by-piece confirmation.

#### 2. The 80,000 pcs at the factory
- PDD issued an ECN: the children's hood became an elastic-bound hood with no drawstring channel.
- Pulls replaced with same-color pulls that passed third-party testing (each color of the new supplier lot tested).
- The 40,000 packed pcs were unpacked and reworked; the 40,000 in-process pcs were made to the new construction.

### D6: Verification and release
1. Samples by color, zipper-pull lot and representative garments were tested by the CPSC-accepted lab: coating lead **< 10 ppm** (below the method reporting limit); zipper function and top-stop pull strength passed.
2. The **CPC was reissued** on the basis of the new test reports, and the tracking label information updated. Certificate eFiling (16 CFR 1110): for the 40,000 pcs in port, the certificate data already filed was updated as directed by CBP/CPSC; for the later 80,000 pcs, the new CPC data was filed electronically with each entry, and release was scheduled only after the broker confirmed acceptance. Specific steps follow CBP/CPSC instructions at the time and the actual documents.
3. Counsel submitted the reconditioning records, test reports and CPC to CBP/CPSC; after written approval, the 40,000 pcs in port were released after about 7 weeks of detention. Document names follow the actual paperwork.
4. The factory's 80,000 pcs shipped under the new CPC, 3 weeks later than planned.

### D7: Preventing recurrence
1. **PLM rules**: triggered by product type and size range: hood/neck drawstrings banned on upper outerwear in sizes 2T–12 (including 12 and L; if a labeled size range covers any of these sizes, the whole garment is treated this way); waist/bottom drawstrings in 2T–16 go to an ASTM F1816 review; hood/neck drawstrings in 14–16 are outside 16 CFR 1120.3 and F1816 and follow customer requirements and internal rules (this customer's manual also bans them). 16 CFR 1615/1616 is triggered only for children's sleepwear.
2. **Trim testing**: coated trims for children's wear are tested by a CPSC-accepted lab **for every color and every production lot**; the garment factory's IQC screens with XRF, and any positive or borderline XRF result must be confirmed with the CPSC method.
3. **Change control**: trim supplier contracts add "subcontracting of any process requires prior written approval" with a damages clause; every trim change is assessed for retesting and CPC reissue.
4. **Sign-off**: compliance sign-off added to the tech pack and the PP sample.

### D8: Loss
- Reconditioning in the bonded warehouse, air-freighted zipper pulls, storage and demurrage, testing and legal fees came to about **$250,000**; factory rework and delay about $90,000; about $340,000 in total.
- The goods in port missed the first wave of floor sets; the customer agreed to a later floor set, and part of the goods sold at promotional prices.
- Losses related to the subcontracted coating were borne by the zipper supplier under the contract.

---

## 3. Interview STAR Talking Points

> **Interviewer**: "Have you handled a quality crisis involving regulations or a customs detention? What was your logic?"

- **Situation**: "A lot of children's hoodies in sizes 4–12: the first 40,000 pcs were sampled by CPSC at the Port of Long Beach and found to have two violations: a hood drawstring, which is a substantial product hazard under 16 CFR 1120.3, and 240 ppm lead in the zipper-pull coating, above the 90 ppm limit."
- **Task**: "As the QA and compliance lead, I had to produce a disposition plan within the legal deadline and find the two gaps separately: why the CPC didn't stop the coating lead, and why design and sign-off didn't stop the drawstring. The drawstring rule in 16 CFR 1120.3 is a 15(j) rule, outside third-party testing and the CPC, so it can only be stopped by design rules and physical checks."
- **Action**:
  1. With counsel, filed a reconditioning application; once approved, removed every drawstring, closed the channels and replaced the zipper pulls in the bonded warehouse, with an independent person verifying every piece;
  2. On root cause, found that the test samples behind the CPC were not the same lot as the bulk trims, because the zipper supplier had subcontracted the coating; and that the children's tech pack was graded down from the adult style;
  3. In the system, set drawstring rules by size range in the PLM, required children's coated trims to be tested by color and lot, and required written approval for supplier subcontracting.
- **Result**: "The goods in port were released with approval after about 7 weeks of detention, with retested lead below 10 ppm and a reissued CPC; the goods never reached the market, so there was no recall. Direct cost was about $340,000, with the coating-related portion borne by the zipper supplier. All other children's styles supplied by the same zipper maker were also sent for testing."
