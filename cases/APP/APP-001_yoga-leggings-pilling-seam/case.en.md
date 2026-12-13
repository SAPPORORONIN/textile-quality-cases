## 1. Background

- **Product**: women's high-waisted paneled yoga leggings (cut-and-sew), adult activewear
- **Customer**: a mid-to-upper-tier US athletic lifestyle brand
- **Fabric**: 75% nylon 66 / 25% spandex, double-sided brushed warp knit, 220 GSM
- **Parties**: QA (lead), PDD pattern and process, Raw Material, Sourcing, a garment factory in Vietnam, the fabric mill
- **Order**: 300,000 pcs, FOB $15, goods value $4,500,000
- **Problem**:
  Four weeks after the first lot of 50,000 pcs launched (shipped from the US DC to stores and e-commerce) and about 15,000 pcs had sold, the style's e-commerce return rate rose from the brand's usual **19%** for similar leggings to **27%**. Customer service reviewed the returned goods with a standard set of reason codes: **the return rate confirmed as quality-related (pilling, seam cracking) rose from 1.1% for similar styles to 7.4%** (as a share of units sold). One-star reviews centered on two points:
  1. Visible pills on the inner thigh after about 3 wears;
  2. The crotch cross seam and the 4-needle 6-thread waistband seam cracking during squats.

> Note on definitions: the total e-commerce return rate for apparel includes size, preference and other reasons and is usually 15–30%; this case's KPI is the physically verified quality return rate, reported separately from the total return rate.

---

## 2. 8D process

```mermaid
flowchart TD
    D1[D1: Team<br>QA + fabric mill + garment factory + PDD] --> D2[D2: Quantify<br>pilling grade 1.5 / seam cracks at 42% elongation]
    D2 --> D3[D3: Containment and inventory disposition<br>hold 35,000 pcs + review 60 tonnes of fabric]
    D3 --> D4[D4: Root cause verification<br>heavy brushing breaks filaments + too little looper thread reserve]
    D4 --> D5[D5: Correction<br>brushing window + textured nylon looper thread + SPI/tension window]
    D5 --> D6[D6: Verification<br>3 production lots + 12 weeks of post-launch tracking]
    D6 --> D7[D7: Standardization<br>QCP / PFMEA / thread selection standard]
```

### D1: Team
- **Lead**: Senior QA Manager
- **Members**: fabric mill dyeing and finishing engineer, PDD technical designer, garment factory IE manager, Sourcing, third-party lab

### D2: Quantifying the problem

| Item | Method | Customer requirement | First-lot result | Verdict |
| :--- | :--- | :--- | :--- | :---: |
| Pilling (Martindale) | ASTM D4970, after 3 launderings, 2,000 rubs | ≥ grade 3.5 | **Grade 1.5** | Fail |
| Pilling (random tumble) | ASTM D3512, after 3 launderings | ≥ grade 3.5 | **Grade 2.0** | Fail |
| Seam extension | Customer seam extension method (specified specimen width, gauge length and pull rate; records elongation at first crack) | First-crack elongation ≥ 120% | **42%** (fabric elongation at break about 180%) | Fail |
| Seam breaking force | Same customer method | ≥ 40 lbf | **18.5 lbf** | Fail |

### D3: Containment and Disposition of inventory
1. **Hold**: of the 35,000 unsold pcs from the first lot, 31,800 at the US DC were placed on WMS hold, and 3,200 on store shelves were pulled back to the DC; store replenishment and e-commerce sales stopped.
2. **Production stop**: the garment factory suspended further cutting and sewing; 60 tonnes of finished fabric in the fabric warehouse were sealed.
3. **Consumers**: customer service opened unconditional returns and exchanges for products already sold. At the 27% total return rate, about 4,050 of the 15,000 pcs sold came back: about 1,110 for quality reasons and about 2,940 for size, preference and other reasons. The units returned for other reasons came from the same lot and had the same pilling and seam defects, so they were not resold and were recycled with labels removed together with the inventory. The roughly 1,110 units returned for quality reasons were likewise recycled with labels removed, with no repair or resale.
4. **Disposition of the 35,000 pcs in stock (31,800 at the DC + 3,200 withdrawn from stores)**: AQL re-inspection showed the pilling and seam problems across all lots. Pilling is a fabric surface-structure problem and cannot be reworked; unpicking and resewing the flatlock seams in the US costs more than the product is worth. The brand decided **not to sell them**; a recycler removed the brand identification and recycled the fiber, with a disposal certificate.
5. **60 tonnes of finished fabric**: fabric that has been heavily brushed cannot be "un-brushed". An anti-pilling finish trialed on retained samples raised pilling only to grade 2.5–3.0, still short of 3.5, so the whole lot was **rejected** and borne by the fabric mill. The mill also had 18 tonnes of unbrushed greige, which could be used after finishing with the new process.
6. **Order adjustment**: re-knitting and finishing take 5–6 weeks; the customer reduced the remaining order from 250,000 to 180,000 pcs and extended delivery by 7 weeks.

### D4: Root Cause Analysis (each cause verified)

#### 1. Pilling
- **Observation and verification**: the same greige was finished with "heavy brushing" and with "light brushing" and compared. Under the microscope the heavily brushed sample showed many more broken surface filaments, and burst strength dropped 18%; the lightly brushed sample pilled at grade 3.5, the heavily brushed one at grade 1.5.
- **Mechanism**: to get a "barely there" hand, the mill used heavy brushing with high pressure and coarse-grit rollers, which broke the surface nylon filaments and created many free fiber ends. In abrasion the fiber ends tangle into pills, and because nylon 66 is strong, the pills do not break off and keep accumulating.
- **System cause**: the brushing parameters (roller grit, pressure, wrap angle, speed) were not in the fabric specification; the mill changed them on its own to improve hand, without telling the customer and without retesting pilling.

#### 2. Seam cracking
- **Mechanism**: how far a flatlock (607 stitch) seam can stretch depends mainly on the thread stored in the stitch (looper thread amount, SPI, tension, differential feed), not on the elongation of the thread itself. In this case the looper thread was ordinary spun polyester (40s/2), the looper tension was too tight and SPI was only 9–10, so the stitch had too little thread reserve. When the fabric stretched, the thread was quickly pulled straight and the seam cracked at 42% elongation, while the fabric itself could stretch to about 180%.
- **Verification**: on the same machine, changing only the looper thread to textured nylon and raising SPI to 13 increased first-crack elongation to over 140%, confirming that the main cause was stitch design, not the fabric.
- **System cause**: the tech pack specified only SPI, with no looper thread type and no seam extension acceptance; the PP sample was checked for appearance only. Thread selection was left to the factory, so **brand PDD and the factory share responsibility**, which also affected the later recovery split.

### D5: Permanent corrective actions

#### 1. Fabric
- The brushing window was set by DOE: four factors (roller grit, pressure, wrap angle, speed), with pilling, burst strength, fabric weight and hand as responses; the window is written into the fabric specification, and any change requires retesting.
- Cellulase bio-polishing does not work on nylon/spandex; free fiber ends are controlled through mechanical parameters, thorough washing and stable heat-setting.
- An anti-pilling finish (waterborne polyurethane type) is only a supporting measure, verified for wash durability and hand, and not the main fix.
- Result: after 3 launderings, D4970 pilling **grade 3.5–4.0**, D3512 **grade 3.5**.

#### 2. Sewing
- **Looper thread**: changed to textured nylon looper thread (exact specification per the thread maker's data and incoming tests); needle thread is core-spun polyester.
- **Stitch parameters**: SPI 12–14; looper tension and differential feed ratio set from the seam extension curve, while also checking puckering and needle holes. Raising SPI alone cannot replace control of thread reserve.
- **Needles**: 65/9 light ball-point needles (a brand's SES type), to avoid cutting the spandex.
- Result: mean first-crack elongation **145%**; breaking force rose from 18.5 lbf to **56.8 lbf** (about +207%); stretched to 2× original length (100% elongation) for 10 cycles per the customer method, with no thread breaks and no visible seam grin.

### D6: Verification
- The first 3 production lots on the new process (about 75,000 pcs in total): pilling was ≥ grade 3.5 on every dye lot of fabric; every per-shift first-article seam extension test on the floor passed.
- **Process capability**: seam breaking force is continuous data. The measurement system %GRR was 9%, and after 60 subgroups Cpk = **1.45**. Pilling is ordinal data, so **only the pass rate and grade distribution are reported; no Cpk is calculated**.
- **12 weeks of post-launch tracking**: the style's total return rate returned to **19.5%** (the brand's usual 19% for similar styles); the verified quality return rate fell to **0.9%**.

### D7: Standardization
1. Issued the "Thread Selection and Stitch Standard for High-Stretch Knit Activewear" (SOP-ENG-089): looper thread type, SPI window and seam extension acceptance method.
2. QCP: every flatlock machine sews a 30 cm test strip at start-up each shift, stretched to 2× original length (100% elongation) for 10 cycles per the customer method and judged for cracks and needle holes; results are posted on the machine board, and test strips never return to production.
3. The fabric specification adds the brushing parameter window and pilling acceptance; in the PFMEA, the RPN for seam bursting fell from 200 to 96 (see the [FMEA template](doc:PB-FMEA)).

### D8: Loss and recovery
- COPQ was about **$1.44M** (actual cost: goods at FOB, handling and testing at actual spend): 35,000 pcs in stock scrapped, $525,000 (FOB); about 1,110 quality returns among the 15,000 sold plus customer service and logistics handling, about $55,000; about 2,940 returned for other reasons and recycled with inventory, $44,100 (FOB); 60 tonnes of fabric rejected, about $720,000 (about $12/kg); testing, expediting and administration about $100,000 (actual spend). Products sold and not returned are not counted as a loss.
- Responsibility: fabric losses borne by the fabric mill; finished-goods losses split "60% fabric cause / 40% stitch cause", with the stitch share negotiated between the garment factory and the brand (for the gap in the tech pack).

---

## 3. Interview STAR Talking Points

> **Interviewer**: "Tell me about the toughest apparel quality crisis you've handled."

- **Situation**: "Four weeks after launch, a 220 GSM nylon/spandex yoga legging's verified quality return rate rose from 1.1% for similar styles to 7.4%, because it pilled after a few wears and the seams cracked in squats. The order was 300,000 pcs, worth $4.5 million."
- **Task**: "I was responsible for confirming the root causes by test as quickly as possible, deciding what to do with the inventory and the fabric, and getting production back on track."
- **Action**:
  1. Confirmed two root causes with comparison tests: the fabric mill had increased brushing on its own and broken the surface filaments; the looper thread and stitch parameters left too little thread reserve, so seams cracked at 42% elongation.
  2. Made the disposition decisions: 35,000 pcs in stock could not be reworked and were recycled with labels removed; 60 tonnes of brushed fabric still failed after an anti-pilling finish and were rejected; the customer cut the remaining order to 180,000 pcs.
  3. Corrected: set the brushing window by DOE; switched the looper thread to textured nylon and locked SPI and tension with a seam extension curve; wrote the per-shift test strip into the QCP.
- **Result**: "Seam breaking force rose from 18.5 to 56.8 lbf, and pilling reached grade 3.5–4.0. In the 12 weeks after relaunch, the quality return rate fell to 0.9% and the total return rate returned to 19.5%, close to the 19% norm for similar styles. The loss was about $1.44 million (goods at FOB, handling and testing at actual spend), shared by responsibility: the fabric loss was borne by the fabric mill, and the finished-goods loss was split 60% to fabric causes and 40% to stitch causes, with the stitch share negotiated between the garment factory and us. The thread and stitch requirements then became a standard for the whole category."
