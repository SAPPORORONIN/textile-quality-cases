## 1. Background

- **Product**: Men's dress shirts (60% cotton / 40% polyester poplin), fusible interlining used on front placket, under-collar, and sleeve placket
- **Customer**: A mid-range American business menswear brand
- **Parties Involved**: QA trim engineer (lead), garment factory fusing workshop, interlining supplier
- **Risk Scope**: 80,000-piece bulk order, FOB approximately $22/piece, garment value approximately $1,760,000
- **Interception Process**: After the first 15,200 garments were completed, QA pulled 10 pieces for wash verification (AATCC 135, home washing machine, cold water gentle cycle, low-temperature tumble dry). After the 3rd wash, 6 pieces showed visible bubbling and delamination on the front placket interlining, and 2 pieces had edge lifting on the sleeve placket interlining; measured peel strength was **2.8 N/cm** (customer requirement: >= **6.0 N/cm** after 3 washes). Additionally, the AATCC 124 durable press appearance rating dropped to **2.5** (requirement: >= **3.5**), with the front placket severely wrinkled due to interlining delamination causing unevenness.

---

## 2. 8D Process

```mermaid
flowchart TD
    D1[D1: Assemble trim and fusing process team] --> D2[D2: Quantify: peel 2.8 N/cm / DP rating 2.5]
    D2 --> D3[D3: Line stop + batch testing of fused cut pieces]
    D3 --> D4[D4: Root cause: adhesive web change + temperature deviation]
    D4 --> D5[D5: Revert to original interlining spec + calibrate + first-article verification]
    D5 --> D6[D6: Wash and peel strength verification]
    D6 --> D7[D7: Trim change control SOP]
```

### D2: Data

| Item | Method | Customer Requirement | First Batch Result | Severity |
| :--- | :--- | :--- | :--- | :---: |
| Post-wash peel strength | 180-degree peel, 50 mm/min, after 3 washes | >= 6.0 N/cm | **2.8 N/cm** | S = 8 |
| Durable press appearance | AATCC 124, after 3 washes | >= 3.5 | **2.5** | S = 7 |

### D3: Containment and Disposition

1. **Line stop**: The fusing workshop suspended use of the affected interlining lot; the remaining 64,800 cut pieces were held unfused.
2. **Batch testing of 15,200 fused cut pieces**:
   - Divided into 4 batches by fusing date (approximately 3,800 pieces each), with 20 pieces randomly sampled per batch for 3-wash peel strength testing.
   - Batch A (earliest): 4.5–5.8 N/cm, close to but below specification — this batch used tail stock of the old adhesive web interlining, with acceptable dot density, but fusing temperature was already running low;
   - Batch B/C: 2.5–4.8 N/cm, nonconforming — new adhesive web compounded by temperature deviation;
   - Batch D (latest): 1.8–3.2 N/cm, worst — new adhesive web, temperature deviation, plus the operator increased conveyor speed by approximately 15% to meet delivery deadlines, shortening dwell time.
3. **Disposition**:
   - **Batch B/C (approximately 7,600 pieces)**: Steam-loosened the interlining for removal, then re-fused with original specification interlining. After steam removal, each piece was inspected for fabric condition: pieces with no thermal damage to the base fabric and no residual adhesive hard spots were eligible for re-fusing. After re-fusing, 5 pieces per batch were sampled, washed 3 times, and tested for peel strength >= 6.0 N/cm with no visible bubbling before release.
   - **3,200 pieces from Batch D**: Front placket interlining had severe bubbling; after steam removal, some fabrics showed irreversible press marks (adhesive dots had penetrated through to the face side at high temperature, forming shiny spots). These cut pieces could not be restored to acceptable appearance through re-fusing. Diverted to the brand's outlet channel at factory store pricing, with care labels changed to "dry clean" (16 CFR 423) to avoid consumer machine washing leading to bubbling.
   - **Batch A (approximately 3,800 pieces) and approximately 600 pieces from Batch D with no thermal damage**: Passed after re-fusing, merged into subsequent production release.
   - Total interlining removal and re-fusing: approximately 12,000 pieces; labor and trim costs approximately $36,000. 3,200 downgraded pieces: loss approximately $38,720 (FOB minus approximately 45% salvage value).
4. **Equipment**: Fusing machine temperature sensor calibration cost $1,800.
5. **Total loss**: Approximately **$76,520**. The interlining supplier bore the trim price differential and interlining removal/re-fusing labor costs; the garment factory bore the equipment calibration cost and downgrade salvage value loss.
6. **Delivery**: line stop and batch wash testing took about 2 days; restocking the original interlining, calibrating the fusing press and the 3-wash first-article check about 3 days; stripping and re-fusing 12,000 pcs with lot-by-lot retesting about 5 days; delivery slipped about 10 days in total.

### D4: Root Cause Analysis

#### 1. Why was peel strength insufficient?

- **Primary cause: Adhesive web specification change on the interlining**. The supplier switched to a different adhesive web because the original adhesive web supplier discontinued production; the new web's polyamide hot-melt adhesive dot density was approximately 75 dots/cm-squared (original specification approximately 110 dots/cm-squared). Individual dots were slightly larger but total coverage area decreased by approximately 20%. The reduced dot density directly decreased the effective bonding area between interlining and fabric.
- **Compounding factor: Fusing machine temperature sensor deviation**. The fusing machine was set to 155 degrees C, but the thermocouple had aged, and actual roller surface temperature was approximately 147 degrees C. The optimal flow temperature for polyamide hot-melt adhesive is approximately 150–160 degrees C; the low actual temperature resulted in insufficient dot melting and penetration, yielding poor anchoring into the fabric fibers.
- **Operational factor**: During Batch D, the operator increased conveyor speed by approximately 15% to meet delivery deadlines, shortening dwell time and exacerbating the effect of insufficient temperature.
- **Systemic cause**: The interlining supplier's change notification was sent only to the procurement department, not copied to QA or the process engineering department; the garment factory had no process requiring re-validation triggered by trim changes.

#### 2. Why did bubbling occur after washing?

When bonding strength is insufficient, the differential swelling rates of the fabric and interlining during washing (cotton-polyester fabric wet swelling approximately 3–5%, polyester interlining approximately 0.5–1%) generate interlaminar shear stress. When stress exceeds local bonding strength, adhesive dots fracture to form micro-cavities; during tumble drying, moisture vapor within the cavities expands, driving delamination to propagate into visible bubbles. The weaker the bonding strength, the fewer wash cycles before bubbling appears.

### D5: Corrective Actions

1. **Trim**: Reverted to original specification interlining (110 dots/cm-squared polyamide adhesive web); the supplier provided written confirmation of adhesive web model and technical parameters; QA incoming inspection includes dot density verification (microscope count) on a sampling basis.
2. **Equipment**: Replaced the fusing machine thermocouple, with post-calibration actual roller surface temperature at 155 +/- 2 degrees C; added to monthly calibration schedule.
3. **Process**: Fusing parameters (temperature, pressure, speed/dwell time) documented on the process card; operators are not permitted to adjust speed independently; daily first-article peel strength rapid test (3 points, >= 6.0 N/cm required to continue production).
4. **System**: Published the "Trim Change Notification and Re-Validation SOP": any raw material, process, or origin change by a supplier must be communicated in writing to the brand's QA, and production cannot proceed until QA signs off; the change notification template was incorporated as an appendix in the supplier manual.

### D6: Verification

- After reverting to original specification interlining, samples were taken from the first and last pieces daily for 3 consecutive days; post-3-wash peel strength was **8.2–9.1 N/cm** (mean of 6 samples 8.5 N/cm), AATCC 124 durable press appearance was **3.5**.
- Extended to 10 washes: peel strength 6.8–7.5 N/cm, still above the 6.0 N/cm requirement; no visible bubbling.
- The remaining 64,800 pieces were produced under the new SOP, with QA sampling inspection and release per batch.

### D7: Standardization

1. Fusing parameter first-article verification added to daily QC checklist;
2. "Trim Change Notification and Re-Validation SOP" incorporated as a scored item in supplier qualification audits;
3. Care labels marked with "machine wash gentle, tumble dry low" per wash verification results (16 CFR 423).

---

## 3. Interview STAR Script

> **Interviewer question**: "How do you manage supplier change risk for trims?"

- **Situation**: "An 80,000-piece dress shirt order — wash verification of the first batch found front placket interlining bubbling and delamination, with peel strength of only 2.8 N/cm versus the customer requirement of >= 6.0."
- **Task**: "I was responsible for trim QA: rapidly identifying the root cause, dispositioning the 15,200 already-fused cut pieces, and preventing recurrence in subsequent production."
- **Action**:
  1. Batch sampling revealed progressively worsening peel strength in later batches; traced back to the supplier switching adhesive web models (dot density from about 110 to about 75 dots/cm-squared, total coverage down by approximately 20%), compounded by an approximately 8 degrees C fusing machine temperature sensor deviation;
  2. 12,000 pieces were steam-stripped and re-fused with original specification interlining, with wash re-verification per batch; 3,200 pieces with irreversible thermal damage to the base fabric were downgraded to the outlet channel with care labels changed to dry clean;
  3. Published a Trim Change Notification and Re-Validation SOP requiring QA sign-off on any supplier change before production can proceed.
- **Result**: "Peel strength recovered to 8.5 N/cm, durable press appearance to 3.5. The cost was approximately $76,520 in rework and downgrade losses plus approximately 10 days of delivery delay. Systemically, we closed the gap where only Purchasing knew about trim changes."
