## 1. Background

- **Fabric**: 100% polyester Taslan 230T with PU microporous coating + DWR (Durable Water Repellent) topcoat finish, for lightweight outdoor jackets
- **Client**: U.S. outdoor brand
- **Parties Involved**: Material QA (lead), Fabric Department, coating/finishing mill, DWR chemical supplier, brand sustainability compliance team
- **Context**: California AB 1817 prohibits intentional addition of PFAS in textiles effective January 1, 2025; total organic fluorine (TOF) >= 100 ppm is considered regulated, dropping to >= 50 ppm from 2027-01-01 (HSC 108970(g)). This style is a lightweight outdoor jacket sold to general consumers, so it does not fall under the delayed exemption for "outdoor apparel for severe wet conditions" (108970(d)), and after the switch to C0 it does not need that exemption anyway. The brand decided to fully phase out fluorinated DWR (C6 chain) in favor of C0 fluorine-free DWR for the 2025 Fall/Winter season. Approximately 60 metric tons of bulk fabric (~200,000 jackets) were involved, with a total garment value of ~$6,000,000 (FOB ~$30/piece).
- **Problem**: The first trial production batch of C0 DWR fabric achieved an initial AATCC 22 spray rating of 90, comparable to the original C6 DWR. However, after 5 home launderings per AATCC 135 Procedure (1)(V)(Aiii), the spray rating dropped to **50** (client requirement: >= **70** after 5 washes). The fabric surface showed visible wetting and no longer beaded water. The PU coating's AATCC 127 hydrostatic head was unaffected (post-5-wash: **10,200 mm**, requirement >= **10,000 mm**), indicating the waterproof barrier remained intact — but surface repellency failure causes consumers to experience "wet-out" during wear: the outer fabric absorbs water, gains weight, and feels cold to the touch, even though water does not actually penetrate to the inside.

---

## 2. Improvement Process (DMAIC Framework)

### Define: Project Scope

- **Y (Output Variable)**: AATCC 22 spray rating after 5 washes
- **Customer CTQ**: >= 70
- **Current Level**: 50 (C0 DWR) / 80 (original C6 DWR baseline)
- **Regulatory Constraint**: After switching to C0, TOF must be below the current 100 ppm threshold, with margin for the 50 ppm threshold from 2027 (CA AB1817)

### Measure: Baseline

| Condition | Initial Spray | After 1 Wash | After 3 Washes | After 5 Washes |
| :--- | :---: | :---: | :---: | :---: |
| C6 DWR (original formulation) | 90 | 90 | 80 | 80 |
| C0 DWR (initial formulation) | 90 | 80 | 70 | **50** |

The initial performance of C0 DWR was comparable to C6, but wash durability degraded significantly faster than C6.

### Analyze: Root Cause and Degradation Mechanism

1. **Chemical Differences Between C6 and C0**: C6 DWR's perfluorocarbon chains self-assemble into a dense, low-surface-energy layer (~10–15 mN/m), and the carbon-fluorine bond is extremely strong, making it resistant to laundering abrasion and surfactants. C0 DWR is typically based on silicone, wax, or polyurethane modifications, with a surface energy of ~20–25 mN/m (higher than C6 but still well below water's 72 mN/m). Its molecular alignment is less ordered and less resistant to laundering abrasion.
2. **Curing Parameter Mismatch**: C6 DWR has a wide curing window (150–170 °C all acceptable); the finishing mill had carried over the C6 parameters of 150 °C/30 s. However, the C0 DWR crosslinker (isocyanate-type) requires higher temperatures for complete crosslinking — the supplier recommended 165 +/- 5 °C / 45 s. Insufficient curing temperature resulted in incomplete crosslinking, leading to poor anchoring of DWR molecules to the fiber surface, which were then easily washed off during laundering.
3. **Softener Interference**: The amino-silicone softener used in post-finishing forms a film on the fiber surface, occupying the anchoring sites intended for DWR molecules. C6 molecules, with their rigid chain structure, can "penetrate" through the softener layer; C0 molecules have softer chains and higher polarity, making them more readily displaced by the softener.

### Improve: DOE Optimization

A 2³ full factorial DOE (8 treatment combinations, 3 specimens per combination) was conducted to screen key factors:

| Factor | Low Level | High Level |
| :--- | :--- | :--- |
| Curing Temperature | 150 °C | 170 °C |
| Curing Time | 30 s | 60 s |
| Softener Application Sequence | Before DWR | After DWR |

**DOE Results** (Response: spray rating after 5 washes):

- Curing temperature had the greatest impact (main effect +25 points), followed by curing time (+10 points); softener sequence showed a significant interaction effect (temperature x softener sequence +8 points).
- Optimal combination: 170 °C / 60 s / softener applied after DWR → post-5-wash spray rating **85**.
- However, at 170 °C/60 s, the fabric hand feel was stiffer (softener applied after + high temperature made the coating denser), and the coating showed slight yellowing.

**Confirmation Trial**: Temperature was reduced to 165 °C/50 s, with softener applied after DWR at reduced concentration (15 g/L → 8 g/L) — post-5-wash spray rating **80**, with hand feel and color both within client acceptance.

**Additional Finding**: When consumers use a household dryer on medium or higher heat (exhaust ~60–70 °C), C0 DWR water repellency can be partially "reactivated" — the dryer heat causes DWR molecular chains to reorganize on the fiber surface. The post-5-wash rating of 80 already accounts for the drying step (AATCC 135 procedure includes low-temperature tumble drying). The client requested that care labels recommend "tumble dry, medium" (the 16 CFR 423 glossary defines Medium only as "set dryer at medium heat" with no temperature; the 87–111 °F Warm range is a wash water temperature and cannot define drying), not high heat, to avoid heat damage to the PU coating; and that product hangtags state "tumble drying helps restore water repellency."

### Control: Validation and Lock-Down

1. **Bulk Production Validation**: 5 consecutive dye lots (~7.5 metric tons) of fabric were finished using the optimized parameters. Post-5-wash spray ratings ranged from **78–82** (mean **80**), meeting the client requirement of >= 70. Post-10-wash spray ratings were 70–75, still within specification.
2. **Hydrostatic Head**: PU-coated side AATCC 127 post-5-wash results were **10,300–10,700 mm** (mean **10,500 mm**); the DWR change did not affect coating performance.
3. **TOF Compliance**: Third-party laboratory testing via combustion ion chromatography (CIC) showed C0 DWR fabric TOF < 20 ppm (well below both the current CA AB1817 threshold of 100 ppm and the 50 ppm threshold from 2027); C6 DWR fabric showed TOF ~800–1,200 ppm as a control.
4. **Process Card Lock-Down**: DWR concentration, curing temperature (165 +/- 3 °C), curing time (50 +/- 5 s), softener concentration and application sequence were documented in the controlled process card; the finishing mill is not permitted to change these independently.
5. **Timeline**: mechanism analysis and DOE design took about 1 week; finishing the 8 DOE groups and washing each 5 times about 2 weeks; the confirmation trial about 1 week; bulk validation on 5 dye lots in parallel with third-party TOF testing about 1 week; fabric development ran about 5 weeks over plan.

---

## 3. Key Lessons

1. **C0 DWR Is Not a Drop-In Replacement for C6**: Although initial performance is comparable, the wash durability mechanisms differ. C0 has a narrower curing window and greater sensitivity to softener and other finishing auxiliaries — full re-validation of process parameters is required.
2. **Gap Between Consumer Experience and Technical Specifications**: The PU coating's hydrostatic head was unchanged (water does not penetrate), but DWR failure causing "wet-out" is perceived by consumers as "not waterproof," strongly driving returns and negative reviews.
3. **Balancing Regulatory Compliance and Performance**: CA AB1817 is a definitive regulatory requirement — non-compliance means the product cannot be sold. However, excessive performance degradation will lose the market. DOE identified the process window that satisfies both compliance and performance.
4. **Care Labels as a Performance Maintenance Tool**: The "dryer reactivation" property of C0 DWR means that proper care is itself part of product performance. Care labels are not only a compliance obligation (16 CFR 423) but also a safeguard for consumer experience.

---

## 4. Interview STAR Script

> **Interviewer Question**: "How do you handle the performance impact of regulatory-driven material substitutions?"

- **Situation**: "60 metric tons of outdoor jacket fabric needed to transition from C6 fluorinated DWR to C0 fluorine-free DWR to comply with California AB1817. Initial water repellency rated 90, no issue — but after 5 washes it dropped from 90 to 50; the client required >= 70."
- **Task**: "I was responsible for the intersection of fabric QA and sustainability compliance, tasked with restoring post-wash water repellency while keeping TOF below the AB1817 threshold (100 ppm now, 50 ppm from 2027)."
- **Action**:
  1. Analyzed the C0 DWR degradation mechanism: the crosslinker was incompletely crosslinked at the original curing temperature, compounded by the softener occupying anchoring sites;
  2. Ran a 2³ DOE screening curing temperature, time, and softener application sequence — the optimum was 170 °C/60 s with softener applied after DWR (85 points), but the hand was stiff and the color slightly yellow, so the confirmation run used 165 °C/50 s with softener applied after DWR at 8 g/L (80 points);
  3. Added "medium heat tumble dry" recommendation to care labels, leveraging C0 DWR's dryer reactivation property.
- **Result**: "Post-5-wash spray rating recovered to 80, TOF < 20 ppm — well below the regulatory threshold, hydrostatic head at 10,500 mm unaffected. All 60 metric tons of bulk fabric were produced under the new parameters; fabric development took approximately 5 additional weeks versus the original plan."
